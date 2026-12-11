"use client";

import React, { useState } from "react";

export default function BlogEndImage({
  src,
  alt,
}: {
  src: string;
  alt: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) {
    return null;
  }

  return (
    <figure className="pt-6">
      <div className="rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 shadow-sm">
        <img
          src={src}
          alt={alt}
          onError={() => setFailedSrc(src)}
          className="w-full max-h-[520px] object-cover"
        />
      </div>
    </figure>
  );
}
