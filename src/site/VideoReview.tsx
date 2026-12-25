import { useState } from "react";

interface Props {
  /** A video file on this site, or a YouTube video id */
  src?: string;
  youtube?: string;
  poster: string;
  alt: string;
  title: string;
  note: string;
}

/** Shows a still picture and only loads the video when someone presses play. */
export const VideoReview = ({ src, youtube, poster, alt, title, note }: Props) => {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="video">
      {playing ? (
        youtube ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtube}?autoplay=1&rel=0&playsinline=1`}
            title={title}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        ) : (
          <video src={src} controls autoPlay playsInline />
        )
      ) : (
        <button type="button" onClick={() => setPlaying(true)}>
          <img src={poster} alt={alt} width={482} height={700} loading="lazy" />
          <span className="play">
            <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
              <circle cx="20" cy="20" r="20" fill="#ffd60a" />
              <path d="M16 12l13 8-13 8z" fill="#12305f" />
            </svg>
            <span>
              <strong>{title}</strong>
              {note}
            </span>
          </span>
        </button>
      )}
    </div>
  );
};
