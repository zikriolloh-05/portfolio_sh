// Отдаёт лёгкую WebP-копию, а исходное фото остаётся запасным вариантом
// для старых браузеров. Сами фотографии не меняются.
export default function Picture({ image, className, priority = false, sizes }) {
  return (
    <picture>
      {image.webp && <source srcSet={image.webp} type="image/webp" sizes={sizes} />}
      <img
        className={className}
        src={image.src}
        alt={image.alt}
        width={image.width}
        height={image.height}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
        fetchpriority={priority ? 'high' : 'auto'}
      />
    </picture>
  );
}
