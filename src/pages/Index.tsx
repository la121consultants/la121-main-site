import { useState } from "react";
import { Link } from "react-router-dom";
import { Page, Arrow } from "@/site/Page";
import RequestForm from "@/site/RequestForm";
import { Reviews } from "@/site/Reviews";
import { VideoReview } from "@/site/VideoReview";
import { articles } from "@/site/articles";
import { CALENDLY, LAB } from "@/site/links";
import blessing from "@/site/img/blessing.jpg";

const CONSULT = { head: "Start with a consultation", cta: "Book my free 30 minutes", price: "Then £50 an hour", href: CALENDLY };

const choices = [
  { label: "I don’t know what job to go for", text: "We’ll look at what you’re good at, what you need from work, and which roles fit both.", ...CONSULT },
  { label: "I want to switch careers", text: "We’ll work out which of your skills carry over and plan the move step by step.", ...CONSULT },
  { label: "I’ve got an interview coming up", text: "Bring the job description. We’ll practise likely questions and sharpen your answers.", ...CONSULT },
  { label: "I keep applying and hear nothing", text: "We’ll rework it so software can read it easily and it still sounds like you.", head: "Start with your CV", cta: "Revamp my CV", price: "£50", href: "/sign-up?for=cv" },
  { label: "I don’t have any experience", text: "Do real tasks from home in Administration, Digital Marketing or AI.", head: "Start with work experience", cta: "Try it free", price: "First module free", href: LAB },
];

const Index = () => {
  const [picked, setPicked] = useState(0);
  const answer = choices[picked];

  return (
    <Page>
      <section className="band orange top hero cols">
        <div>
          <h1>Not sure what to do next to get a job?</h1>
          <p>Talk it through with a career consultant, one to one. Pick what sounds like you and we’ll show you where to start.</p>
        </div>
        <div className="stack" style={{ gap: 10 }}>
          {choices.map((c, i) => (
            <button key={c.label} type="button" className="choice" aria-pressed={i === picked} onClick={() => setPicked(i)}>
              {c.label}
            </button>
          ))}
          <div className="answer" aria-live="polite">
            <h2>{answer.head}</h2>
            <p>{answer.text}</p>
            <div className="row">
              <a href={answer.href} className="btn">{answer.cta}</a>
              <strong>{answer.price}</strong>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="band">
        <h2>Three ways we help</h2>
        <div className="cards">
          <div className="card wide navy">
            <h3>Career consultation</h3>
            <p>Online, just you and a consultant. Find a direction, plan a career switch or practise for an interview. You leave knowing your next steps.</p>
            <p className="price"><b>30 minutes free</b>then £50 an hour</p>
            <a href={CALENDLY} className="btn btn-yellow">Book my free 30 minutes</a>
          </div>
          <div className="card peach">
            <h3>CV revamp</h3>
            <p>Applying and hearing nothing? We rework your CV so software can read it easily and it still sounds like you.</p>
            <p className="price"><b>£50</b></p>
            <Link to="/sign-up?for=cv" className="btn">Revamp my CV</Link>
          </div>
          <div className="card yellow">
            <h3>Work experience</h3>
            <p>Real tasks from home in Administration, Digital Marketing or AI, with a certificate and reference.</p>
            <p className="price"><b>Start free</b>then £5.99 a month, 3-month minimum</p>
            <Link to="/#work" className="btn">See work experience</Link>
          </div>
        </div>
      </section>

      <section id="work" className="band navy cols" style={{ alignItems: "center" }}>
        <VideoReview
          src="/videos/blessing-review.mp4"
          poster={blessing}
          alt="Blessing talking to camera, holding a small microphone"
          title="Watch Blessing’s story"
          note="1 min 34 sec, with captions"
        />
        <div className="stack" style={{ flex: "2 1 420px", gap: 24 }}>
          <h2>“This program changed my career path”</h2>
          <p className="lead">Every job asks for experience. Get it from home, around your life, and finish with a certificate and a professional reference.</p>
          <div className="row">
            <a href={LAB} className="btn btn-orange">Try the first module free</a>
            <span>
              Students can also <Link to="/work-experience" className="link" style={{ padding: 0 }}>join our live digital marketing team</Link>, £29.99 a month.
            </span>
          </div>
        </div>
      </section>

      <Reviews />

      <section id="advice" className="band cols">
        <div className="card orange">
          <h2 style={{ fontSize: 34 }}>What’s stopping you getting hired?</h2>
          <p>Answer three quick questions and see what to fix first. Free, no email needed.</p>
          <Link to="/quiz" className="btn">Take the quiz</Link>
        </div>
        <div style={{ flex: "2 1 440px" }}>
          <h2 style={{ marginBottom: 20 }}>Free advice</h2>
          <ul className="list">
            {articles.slice(0, 4).map((a) => (
              <li key={a.slug}><Link to={`/${a.slug}`}><span>{a.label}</span><Arrow /></Link></li>
            ))}
          </ul>
          <div className="row">
            <Link to="/advice" className="link">See all advice</Link>
            <Link to="/ebooks" className="link">Browse our eBooks, from £1.99</Link>
          </div>
        </div>
      </section>

      <section id="other" className="band peach cols">
        <div className="stack">
          <h2>Need any other job search support?</h2>
          <p className="lead">Sign up for our personalised service. Tell us what you need and we can tailor it to you.</p>
        </div>
        <div style={{ flex: "1.3 1 340px" }}>
          <RequestForm kind="support" question="What do you need help with?" button="Sign me up" />
        </div>
      </section>

      <section className="band row" style={{ justifyContent: "space-between", gap: "24px 72px" }}>
        <div style={{ flex: "1 1 320px" }}>
          <h2 style={{ marginBottom: 12 }}>Start with 30 minutes free</h2>
          <p style={{ maxWidth: "38em" }}>Tell us where you’re stuck and we’ll say honestly what would help. Carry on at £50 an hour only if you want to.</p>
        </div>
        <a href={CALENDLY} className="btn btn-orange btn-big">Book a free consultation</a>
      </section>

      <section className="strip">
        <p><strong>Need a website?</strong> We build them from £199.</p>
        <Link to="/websites" className="link">Contact us for a quote</Link>
      </section>
    </Page>
  );
};

export default Index;
