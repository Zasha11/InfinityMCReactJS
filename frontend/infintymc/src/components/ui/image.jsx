// Keep native image dimensions to prevent layout shifts as artwork loads.
export function Image({
  src,
  alt,
  fill = false,
  preload = false,
  style,
  ...props
}) {
  const image = typeof src === "string" ? { src } : src;
  return (
    <img
      {...props}
      src={image.src}
      alt={alt}
      width={fill ? undefined : (image.width ?? props.width)}
      height={fill ? undefined : (image.height ?? props.height)}
      fetchPriority={preload ? "high" : undefined}
      loading={preload ? "eager" : props.loading}
      decoding="async"
      style={
        fill
          ? {
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              ...style,
            }
          : style
      }
    />
  );
}
