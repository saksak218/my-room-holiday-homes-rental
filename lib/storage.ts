import { GetObjectCommand, PutObjectCommand, DeleteObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

const localDirectory = join(process.cwd(), ".local-media");
type Storage = { client: S3Client; bucket: string };
let storage: Storage | undefined;

function objectStorage() {
  const endpoint = process.env.S3_ENDPOINT || process.env.AWS_ENDPOINT_URL_S3;
  const accessKeyId = process.env.S3_ACCESS_KEY_ID || process.env.AWS_ACCESS_KEY_ID;
  const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY || process.env.AWS_SECRET_ACCESS_KEY;
  const bucket = process.env.S3_BUCKET;
  if (!endpoint && !bucket && process.env.VERCEL !== "1") return null;
  if (!endpoint || !accessKeyId || !secretAccessKey || !bucket) throw new Error("Private photo storage is not configured");
  return storage ??= {
    client: new S3Client({
      endpoint, credentials: { accessKeyId, secretAccessKey }, forcePathStyle: true,
      region: process.env.S3_REGION || process.env.AWS_REGION || "us-east-2",
      requestChecksumCalculation: "WHEN_REQUIRED",
      responseChecksumValidation: "WHEN_REQUIRED",
    }),
    bucket,
  };
}

function key(filename: string) {
  if (!/^[0-9a-f-]{36}\.webp$/.test(filename)) throw new Error("Invalid gallery photo key");
  return filename;
}

export async function putPhoto(filename: string, bytes: Buffer) {
  const remote = objectStorage();
  if (remote) {
    await remote.client.send(new PutObjectCommand({
      Bucket: remote.bucket, Key: key(filename), Body: bytes, ContentType: "image/webp",
    }));
    return;
  }
  await mkdir(localDirectory, { recursive: true, mode: 0o700 });
  await writeFile(join(localDirectory, key(filename)), bytes, { flag: "wx", mode: 0o600 });
}

export async function getPhoto(filename: string) {
  const remote = objectStorage();
  if (remote) {
    const result = await remote.client.send(new GetObjectCommand({ Bucket: remote.bucket, Key: key(filename) }));
    if (!result.Body) throw new Error("Gallery photo missing");
    return Uint8Array.from(await result.Body.transformToByteArray());
  }
  return Uint8Array.from(await readFile(join(localDirectory, key(filename))));
}

export async function deletePhoto(filename: string) {
  const remote = objectStorage();
  if (remote) {
    await remote.client.send(new DeleteObjectCommand({ Bucket: remote.bucket, Key: key(filename) }));
  } else {
    await rm(join(localDirectory, key(filename)), { force: true });
  }
}
