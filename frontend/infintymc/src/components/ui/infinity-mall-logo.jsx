import { images } from "../../lib/images";
const infinityMallArtwork = images["infinity-mall-logo.png"];

export function InfinityMallLogo({ className }) {
  return (
    <svg
      role="img"
      aria-label="InfinityMall"
      // Frame the visible artwork without altering the supplied PNG.
      viewBox="1294 1101 1186 897"
      width={1186}
      height={897}
      className={className}
    >
      <image
        href={infinityMallArtwork.src}
        width={infinityMallArtwork.width}
        height={infinityMallArtwork.height}
      />
    </svg>
  );
}
