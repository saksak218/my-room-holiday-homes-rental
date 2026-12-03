"use client";
import { ArrowLeft, ArrowRight, Images } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/dialog";

type GalleryPhoto = { id: string; url: string; alt: string };
export function Gallery({ photos }: { photos: GalleryPhoto[] }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  if (!photos.length) return <div className="panel">Photography is pending for this home.</div>;
  const image = photos[active];
  function show(index: number) { setActive(index); setOpen(true); }
  function step(diff: number) { setActive((current) => (current + diff + photos.length) % photos.length); }
  return <>
    <div className={photos.length === 1 ? "gallery single" : photos.length === 2 ? "gallery gallery-pair" : "gallery"}>
      {photos.slice(0, 3).map((photo, index) => <button type="button" key={photo.id} onClick={() => show(index)} aria-label={`Open photo ${index + 1}`}>
        <Image src={photo.url} alt={photo.alt} fill loading={index === 0 ? "eager" : "lazy"} fetchPriority={index === 0 ? "high" : undefined} unoptimized={photo.url.startsWith("/api/")}
          sizes={index === 0 ? "(max-width: 600px) 94vw, 64vw" : "(max-width: 600px) 1vw, 31vw"} />
      </button>)}
      <button type="button" className="gallery-all inline-flex items-center gap-2" onClick={() => show(0)}><Images size={16} /> All {photos.length} photos</button>
    </div>
    <Modal open={open} onOpenChange={setOpen} title="Property photos" wide>
      <div onKeyDown={(event) => {
        if (event.key === "ArrowLeft") step(-1);
        if (event.key === "ArrowRight") step(1);
      }}>
        <div className="dialog-image"><Image src={image.url} alt={image.alt} fill unoptimized={image.url.startsWith("/api/")} sizes="90vw" /></div>
        <div className="photo-switcher">
          <Button variant="outline" size="sm" onClick={() => step(-1)} disabled={photos.length < 2}><ArrowLeft size={15} /> Previous</Button>
          <span role="status">{active + 1} / {photos.length}</span>
          <Button variant="outline" size="sm" onClick={() => step(1)} disabled={photos.length < 2}>Next <ArrowRight size={15} /></Button>
        </div>
      </div>
    </Modal>
  </>;
}
