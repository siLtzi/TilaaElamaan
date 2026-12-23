"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function InstagramImage({ src, alt, fallback }: { src: string; alt: string; fallback?: { src: string; alt: string } }) {
  const [failedSrc, setFailedSrc] = useState<string[]>([]);
  const usingFallback = failedSrc.includes(src);
  const current = usingFallback ? fallback?.src : src;
  const visible = current && !failedSrc.includes(current);
  const marker = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    marker.current?.setAttribute("data-instagram-ready", "");
  }, []);

  return (
    <span className="instagram-picture" ref={marker}>
      {visible ? (
        <Image
          src={current}
          alt={usingFallback ? fallback?.alt || alt : alt}
          fill
          sizes="(min-width: 1568px) 230px, (min-width: 1200px) 16vw, 30vw"
          loading="lazy"
          onError={() => setFailedSrc((failed) => [...failed, current])}
        />
      ) : <span className="instagram-image-unavailable">Kuva ei ole saatavilla</span>}
    </span>
  );
}
