interface LandingHeroImageProps {
  src: string;
  alt: string;
}

/** Foto principal de una landing, bajo el titular. Carga con prioridad porque
 * es lo primero que se ve. */
const LandingHeroImage = ({ src, alt }: LandingHeroImageProps) => (
  <img
    src={src}
    alt={alt}
    width={1024}
    height={640}
    loading="eager"
    decoding="async"
    className="w-full aspect-[16/10] object-cover rounded-2xl border border-border shadow-card-hover"
  />
);

export default LandingHeroImage;
