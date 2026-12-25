import { Link } from "react-router-dom";
import { Page, Arrow } from "@/site/Page";
import { articles } from "@/site/articles";

const groups: [string, string[]][] = [
  ["Interviews and applications", ["ai-interviews", "ai-cv", "no-replies"]],
  ["Finding your direction", ["career-change", "redundancy", "career-consultation-cost"]],
  ["Getting experience", ["no-experience", "virtual-work-experience"]],
];

const Advice = () => (
  <Page>
    <section className="band orange top stack">
      <h1 style={{ maxWidth: "none" }}>Straight answers for your job search</h1>
      <p style={{ fontSize: 20 }}>Short guides on what people are asking right now.</p>
    </section>
    <div className="band stack" style={{ gap: 48 }}>
      {groups.map(([name, slugs]) => (
        <section key={name} className="cols" style={{ gap: "12px 72px" }}>
          <h2 style={{ fontSize: 30 }}>{name}</h2>
          <ul className="list" style={{ flex: "2 1 440px" }}>
            {slugs.map((slug) => (
              <li key={slug}>
                <Link to={`/${slug}`}><span>{articles.find((a) => a.slug === slug)?.label}</span><Arrow /></Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
    <section className="band peach row" style={{ justifyContent: "space-between", paddingBlock: 48 }}>
      <div>
        <h2 style={{ fontSize: 32 }}>Not sure where to start?</h2>
        <p>Three quick questions will show you what to fix first.</p>
      </div>
      <Link to="/quiz" className="btn">Take the quiz</Link>
    </section>
  </Page>
);

export default Advice;
