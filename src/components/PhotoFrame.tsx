import Image from 'next/image';

/**
 * Foto de proyecto sin recortar: se ve completa (object-contain) sobre un fondo suave hecho con su
 * propio placeholder borroso, así cualquier proporción —horizontal o vertical— llena el marco sin
 * barras vacías ni cortes. El contenedor debe tener tamaño (aspect-ratio o alto) y `relative`.
 */
export function PhotoFrame({
  src,
  blur,
  alt,
  sizes,
  priority,
  quality,
  imgClassName = '',
  className = '',
}: {
  src: string;
  blur: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  quality?: number;
  /** Clases del <img> (transiciones al hover, etc.). */
  imgClassName?: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute inset-0 overflow-hidden ${className}`}
      style={{
        backgroundImage: `linear-gradient(rgba(25,25,25,0.12), rgba(25,25,25,0.12)), url(${blur})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        quality={quality}
        placeholder="blur"
        blurDataURL={blur}
        className={`object-contain ${imgClassName}`}
      />
    </div>
  );
}
