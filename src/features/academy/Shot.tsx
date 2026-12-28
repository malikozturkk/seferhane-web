"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import { shots, type ShotName } from "@/content/academy/shots";
import { useMessages } from "@/i18n/client";
import { cx, fill } from "@/lib/format";
import styles from "./Shot.module.css";

type ShotProps = { name: ShotName; alt: string };

/** Panel görüntüsü; basınca gerçek boyutunda açılır. */
export function Shot({ name, alt }: ShotProps) {
  const { shot: text } = useMessages("guides");
  const [zoomed, setZoomed] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [width, height] = shots[name];
  const src = `/academy/${name}.webp`;
  const close = () => setZoomed(false);

  useEffect(() => {
    if (zoomed) dialogRef.current?.showModal();
  }, [zoomed]);

  return (
    <figure className={cx(styles.shot, width <= 420 ? styles.phone : width <= 800 && styles.window)}>
      <button type="button" className={styles.open} aria-label={fill(text.enlarge, { alt })} onClick={() => setZoomed(true)}>
        {/* Dosyalar zaten webp ve ekranın iki katı; yeniden sıkıştırmak yazıları bulanıklaştırır. */}
        <Image src={src} alt={alt} width={width} height={height} unoptimized />
        <span className={styles.hint} aria-hidden="true">
          <Maximize2 size={14} />
          {text.hint}
        </span>
      </button>
      {zoomed && (
        <dialog ref={dialogRef} className={styles.zoom} aria-label={alt} onClose={close} onClick={close}>
          <Image
            src={src}
            alt={alt}
            width={width}
            height={height}
            unoptimized
            loading="eager"
            style={{ "--shot-width": `${width}px` } as CSSProperties}
          />
          <button type="button" className={styles.close} aria-label={text.close} onClick={close}>
            <X size={20} />
          </button>
        </dialog>
      )}
    </figure>
  );
}
