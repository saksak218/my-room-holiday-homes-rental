"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

type CardPhoto = { src: string; alt: string; unoptimized: boolean };

export function CardGallery({ photos, href, title }: {
  photos: CardPhoto[];
  href: string;
  title: string;
}) {
  const [index, setIndex] = useState(0);
  const photo = photos[index];

  return (
    <>
      <Link prefetch={false} className="card-photo-link" href={href} aria-label={`View ${title}`}>
        {photo
          ? <Image src={photo.src} alt={photo.alt} fill unoptimized={photo.unoptimized}
            sizes="(max-width: 520px) calc(100vw - 32px), (max-width: 1023px) 47vw, 420px" />
          : <span className="no-photo">Photo pending</span>}
      </Link>
      {photos.length > 1 && (
        <div className="card-gallery-controls">
          <button type="button" className="icon-button" aria-label="Previous photo"
            onClick={() => setIndex((current) => (current + photos.length - 1) % photos.length)}><ChevronLeft size={19} /></button>
          <span className="card-photo-count" aria-live="polite" aria-atomic="true">
            <span className="sr-only">Photo </span>{index + 1} / {photos.length}
          </span>
          <button type="button" className="icon-button" aria-label="Next photo"
            onClick={() => setIndex((current) => (current + 1) % photos.length)}><ChevronRight size={19} /></button>
        </div>
      )}
    </>
  );
}
