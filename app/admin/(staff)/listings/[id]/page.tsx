import { asc, eq } from "drizzle-orm";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { AdminActionForm } from "@/components/admin-action-form";
import { photoUrl } from "@/components/home-card";
import { PhotoUpload } from "@/components/photo-upload";
import { SelectField } from "@/components/ui/form-controls";
import { database } from "@/db";
import { listings, photos } from "@/db/schema";
import { requireStaff } from "@/lib/access";
import { saveListing } from "../actions";

export default async function EditListingPage({ params }: PageProps<"/admin/listings/[id]">) {
  await requireStaff("manager");
  const { id } = await params;
  if (id !== "new" && !z.uuid().safeParse(id).success) notFound();

  const db = database();
  const [home, communities, agents, amenities] = await Promise.all([
    id === "new" ? undefined : db.query.listings.findFirst({
      where: eq(listings.id, id), with: { photos: { orderBy: [asc(photos.position)] }, amenities: true },
    }),
    db.query.communities.findMany(), db.query.agents.findMany(), db.query.amenities.findMany(),
  ]);
  if (id !== "new" && !home) notFound();

  return <>
    <Link className="breadcrumb" href="/admin/listings">← All listings</Link>
    <h1>{home ? home.title : "Add a listing."}</h1>
    <div className="admin-stack">
      <section className="panel">
        <h2>Listing details</h2>
        <AdminActionForm label={home ? "Save listing" : "Create draft"} action={saveListing.bind(null, home?.id ?? null)}>
          <div className="admin-form-grid">
            <label className="field">Listing title<input name="title" defaultValue={home?.title} maxLength={85} required /></label>
            <label className="field">Headline<input name="headline" defaultValue={home?.headline} maxLength={140} required /></label>
            <label className="field full">Description<textarea name="description" defaultValue={home?.description} maxLength={2500} required /></label>
            <SelectField label="Community" name="communityId" defaultValue={home?.communityId}
              options={communities.map(({ id, name }) => ({ value: id, label: name }))} />
            <SelectField label="Rental contact" name="agentId" defaultValue={home?.agentId}
              options={agents.map(({ id, name }) => ({ value: id, label: name }))} />
            <SelectField label="Home type" name="type" defaultValue={home?.type} options={[
              { value: "studio", label: "Studio" }, { value: "apartment", label: "Apartment" },
            ]} />
            <SelectField label="Publication status" name="status" defaultValue={home?.status} options={[
              { value: "draft", label: "Draft" },
              ...(home ? [{ value: "published", label: "Published" }, { value: "archived", label: "Archived" }] : []),
            ]} />
            <label className="field">Bedrooms<input name="bedrooms" type="number" min="0" max="6" defaultValue={home?.bedrooms ?? 0} required /></label>
            <label className="field">Bathrooms<input name="bathrooms" type="number" min="1" max="8" defaultValue={home?.bathrooms ?? 1} required /></label>
            <label className="field">Guest capacity<input name="capacity" type="number" min="1" max="16" defaultValue={home?.capacity ?? 2} required /></label>
            <label className="field">Floor area (sq ft)<input name="area" type="number" min="100" max="20000" defaultValue={home?.area} required /></label>
            <label className="field">Monthly rent (AED)<input name="rent" type="number" min=".01" max="999999" step=".01" defaultValue={home ? home.rentFils / 100 : undefined} required /></label>
            <label className="field flex items-center"><input name="featured" type="checkbox" defaultChecked={home?.featured} /> Show in featured homes</label>
            <label className="field">Included in rent (one item per line)<textarea name="inclusions" defaultValue={home?.inclusions.join("\n")} maxLength={1000} /></label>
            <label className="field">Excluded from rent (one item per line)<textarea name="exclusions" defaultValue={home?.exclusions.join("\n")} maxLength={1000} /></label>
            <label className="field full">Separate charges (one item per line)<textarea name="separateCharges" defaultValue={home?.separateCharges.join("\n")} maxLength={1000} /></label>
            <fieldset className="full"><legend className="field">Amenities</legend><div className="amenities-grid">{amenities.map((amenity) =>
              <label className="field flex items-center" key={amenity.id}><input type="checkbox" name="amenities" value={amenity.id}
                defaultChecked={home?.amenities.some((entry) => entry.amenityId === amenity.id)} /> {amenity.name}</label>)}</div></fieldset>
          </div>
        </AdminActionForm>
      </section>
      {home && <section className="panel">
        <h2>Gallery</h2>
        <div className="mb-4 flex flex-wrap gap-2">{home.photos.map((photo) => <div className="small-image" key={photo.id}><Image src={photoUrl(photo)} alt={photo.alt} fill unoptimized={!photo.source.startsWith("/images/")} sizes="115px" /></div>)}</div>
        <PhotoUpload listingId={home.id} />
        {home.status === "published" && <Link className="button button-outline mt-3" href={`/properties/${home.slug}`}>View published listing</Link>}
      </section>}
    </div>
  </>;
}
