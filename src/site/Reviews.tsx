import { VideoReview } from "./VideoReview";
import corine from "./img/corine.jpg";
import donatus from "./img/donatus.jpg";
import joyce from "./img/joyce.jpg";
import oluwaseun from "./img/oluwaseun.jpg";
import teresa from "./img/teresa.jpg";

// To swap a video, change its YouTube id here. It is the last part of the video's link.
const videos = [
  {
    name: "Donatus",
    youtube: "1J0ZxhptlmM",
    poster: donatus,
    alt: "Donatus talking to camera",
    length: "3 min, with captions",
    role: "Digital marketing work experience",
  },
  {
    name: "Joyce A",
    youtube: "BGBPJ4Iyh_s",
    poster: joyce,
    alt: "Joyce talking to camera",
    length: "1 min 11 sec",
    role: "Marketing Assistant, November 2025 to February 2026",
    quote: "It provided real tasks, real expectations, and real impact, which helped me build confidence and sharpen my skills.",
  },
];

const written = [
  {
    name: "Oluwaseun Sewo",
    img: oluwaseun,
    role: "Three months’ work experience, 2026",
    quote:
      "My 3-month experience with LA121 Consultants gave me practical skills in content creation, copywriting, design, and social media management. It boosted my confidence, creativity, and teamwork skills. I’m grateful for the opportunity to learn and grow.",
  },
  {
    name: "Corine Chiyembekeza",
    img: corine,
    role: "Marketing Assistant to Marketing Manager, 2025",
    quote: "The supportive environment and hands-on experience helped me grow both professionally and personally.",
  },
  {
    name: "Teresa Waigwa",
    img: teresa,
    role: "Marketing Assistant to Marketing Manager, 2024–25",
    quote: "It made it easy for me to manage my time, which helped me stay consistent without feeling overwhelmed.",
  },
];

/** Reviews from people on the live digital marketing team, not the LA121 Lab. */
export const Reviews = () => (
  <section id="reviews" className="band peach">
    <h2>From our digital marketing team</h2>
    <div className="reviews">
      {videos.map((v) => (
        <figure key={v.name} className="review-video">
          <VideoReview youtube={v.youtube} poster={v.poster} alt={v.alt} title={`Watch ${v.name.split(" ")[0]}’s review`} note={v.length} />
          <figcaption>
            <strong>{v.name}</strong>
            {v.role}
            {v.quote && <blockquote>“{v.quote}”</blockquote>}
            <a href={`https://www.youtube.com/watch?v=${v.youtube}`} className="link">Watch on YouTube</a>
          </figcaption>
        </figure>
      ))}
      <div className="review-words">
        {written.map((w) => (
          <figure key={w.name} className="quote">
            <img src={w.img} alt={w.name} width={72} height={72} loading="lazy" />
            <div>
              <blockquote>“{w.quote}”</blockquote>
              <figcaption><strong>{w.name}</strong>{w.role}</figcaption>
            </div>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
