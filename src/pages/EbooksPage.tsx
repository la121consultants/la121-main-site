import { Link } from "react-router-dom";
import { Page } from "@/site/Page";
import { CALENDLY, LAB } from "@/site/links";
import ai from "@/site/img/ebooks/ai.jpg";
import international from "@/site/img/ebooks/international.jpg";
import networking from "@/site/img/ebooks/networking.jpg";
import returning from "@/site/img/ebooks/returning.jpg";
import sideHustle from "@/site/img/ebooks/side-hustle.jpg";

const FREE_GUIDE = "https://drive.google.com/file/d/1bdi2Iw6LJ4pi1v-gQZtQ0JwVoGws3V3m/view";

const ebooks = [
  {
    need: "I’m an international student",
    title: "From Degree to Career",
    cover: international,
    text: "Ten ways to land a job in the UK after your degree, from a UK-style CV to finding employers who can sponsor you.",
    note: "Visa update: if you apply for a Graduate visa from 1 January 2027 it lasts 18 months, not the 2 years in the guide. It stays 3 years after a PhD.",
    price: "Free",
  },
  {
    need: "I’m going back to work after a baby",
    title: "Returning to Work After Having a Baby",
    cover: returning,
    text: "Rebuild your confidence, update your CV, explain your break at interview and settle back in.",
    price: "£9.99",
  },
  {
    need: "I don’t know anyone in my industry",
    title: "Networking: Unlocking Career Success",
    cover: networking,
    text: "How to start conversations, use LinkedIn and stay in touch, with example messages and a goal sheet.",
    price: "£9.99",
  },
  {
    need: "I want to earn on the side",
    title: "Side Hustle Success Playbook",
    cover: sideHustle,
    text: "Choose an idea that fits your skills and fit it around your job. Includes a workbook and a 30-day calendar.",
    price: "£14.99",
  },
];

const EbooksPage = () => (
  <Page>
    <section className="band orange top">
      <h1 style={{ marginBottom: 16 }}>eBooks for your job search</h1>
      <p className="lead">Short guides to read in your own time. Pick the one that fits where you are now.</p>
    </section>

    <section className="band navy ebook-main">
      <img src={ai} alt="Cover of Smart Ways to Use AI to Land Your Next Job" width={440} height={660} />
      <div className="stack">
        <h2>Smart Ways to Use AI to Land Your Next Job</h2>
        <p className="lead">Use AI to find the right jobs, write applications and prepare for interviews. With tips for admin, marketing, project management and finance.</p>
        <p className="price"><b>£1.99</b>Download it straight away</p>
        <a href={`${LAB}ebook`} className="btn btn-yellow">Buy for £1.99</a>
      </div>
    </section>

    <section className="band">
      <h2>What’s your situation?</h2>
      <div className="ebooks">
        {ebooks.map((e) => (
          <article key={e.title} className="ebook">
            <img src={e.cover} alt={`Cover of ${e.title}`} width={440} height={600} loading="lazy" />
            <div className="stack">
              <h3>{e.need}</h3>
              <p><strong>{e.title}</strong></p>
              <p>{e.text}</p>
              {e.note && <p className="small">{e.note}</p>}
              <div className="row">
                <strong className="cost">{e.price}</strong>
                {e.price === "Free" ? (
                  <a href={FREE_GUIDE} className="btn">Read it free</a>
                ) : (
                  <Link to={`/sign-up?for=ebook&title=${encodeURIComponent(e.title)}`} className="btn">Order this eBook</Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>

    <section className="band peach row" style={{ justifyContent: "space-between", gap: "24px 72px" }}>
      <div style={{ flex: "1 1 320px" }}>
        <h2 style={{ marginBottom: 12 }}>Rather talk it through?</h2>
        <p style={{ maxWidth: "38em" }}>Your first 30 minutes with a career consultant are free. After that it’s £50 an hour.</p>
      </div>
      <a href={CALENDLY} className="btn btn-big">Book a free consultation</a>
    </section>
  </Page>
);

export default EbooksPage;
