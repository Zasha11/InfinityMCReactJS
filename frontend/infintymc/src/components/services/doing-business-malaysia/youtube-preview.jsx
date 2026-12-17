import { Image } from "../../ui/image";
import { ArrowUpRight, Play } from "lucide-react";
import { useState } from "react";
export function YoutubePreview({ id, label }) {
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const href = `https://www.youtube.com/watch?v=${id}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Watch ${label} on YouTube (opens in a new tab)`}
      className="group block overflow-hidden rounded-lg border border-[#e9e0d5] bg-white transition-colors hover:border-gold"
    >
      <div className="relative aspect-video overflow-hidden bg-[#38251b]">
        {!thumbnailFailed && (
          <Image
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            width={480}
            height={360}
            alt=""
            loading="lazy"
            onError={() => setThumbnailFailed(true)}
            className="h-full w-full object-cover transition-transform group-hover:scale-[1.03]"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center bg-black/15">
          <span className="flex h-14 w-14 items-center justify-center rounded-full border border-gold-light/70 bg-[#980e0d] text-white shadow-lg transition-colors group-hover:bg-[#7c0a09]">
            <Play
              size={23}
              fill="currentColor"
              className="ml-1"
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
      <div className="flex items-center justify-between gap-4 p-4 text-sm font-semibold text-[#980e0d]">
        <span>
          {label}
          <span className="mt-1 block text-xs font-normal text-[#78685c]">
            Watch on YouTube
          </span>
        </span>
        <ArrowUpRight size={18} className="shrink-0" aria-hidden="true" />
      </div>
    </a>
  );
}
