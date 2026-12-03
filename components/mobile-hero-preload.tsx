"use client";

import { preload } from "react-dom";

export function MobileHeroPreload({ srcSet, sizes, media, src }: {
  srcSet: string;
  sizes: string;
  media: string;
  src: string;
}) {
  preload(src, {
    as: "image",
    type: "image/avif",
    media,
    imageSrcSet: srcSet,
    imageSizes: sizes,
    fetchPriority: "high",
  });
  return null;
}
