import { toOptimizedWebp } from "../data/portfolioData";

/**
 * Renders a crisp screenshot or photo, using a lossless WebP source when available.
 */
export function MediaPicture({ fileName, alt, ...imgProps }) {
  const baseUrl = import.meta.env.BASE_URL;
  const optimizedPath = toOptimizedWebp(fileName);

  if (!optimizedPath) {
    return <img src={`${baseUrl}${fileName}`} alt={alt} {...imgProps} />;
  }

  return (
    <picture>
      <source srcSet={`${baseUrl}${optimizedPath}`} type="image/webp" />
      <img src={`${baseUrl}${fileName}`} alt={alt} {...imgProps} />
    </picture>
  );
}
