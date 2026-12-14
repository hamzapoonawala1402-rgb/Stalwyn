import Image from "next/image";
import { imageDisclosure, type Photo } from "@/lib/imagery";

export function EditorialPhoto({
  photo,
  priority = false,
  frame = "intro",
  sizes,
}: {
  photo: Photo;
  priority?: boolean;
  frame?: "hero" | "intro" | "card";
  sizes: string;
}) {
  return (
    <figure className={`editorial editorial-${frame}`}>
      <div className="editorial-frame">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectFit: "cover", objectPosition: photo.objectPosition }}
        />
      </div>
      <figcaption>{imageDisclosure}</figcaption>
    </figure>
  );
}
