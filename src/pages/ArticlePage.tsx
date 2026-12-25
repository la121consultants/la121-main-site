import { Link } from "react-router-dom";
import { Page } from "@/site/Page";
import type { Article } from "@/site/articles";
import { CALENDLY, LAB } from "@/site/links";

const ArticlePage = ({ article }: { article: Article }) => {
  const lab = article.offer === "lab";
  return (
    <Page>
      <article className="article">
        <div>
          <Link to="/advice" className="link">All advice</Link>
          <h1>{article.h1}</h1>
          <div className="prose" dangerouslySetInnerHTML={{ __html: article.body }} />
        </div>
        <aside className="navy stack">
          <h2>{article.offerHead}</h2>
          <p>
            {lab
              ? "Practical tasks in Administration, Digital Marketing or AI, with a certificate and reference."
              : "One to one with a career consultant, online."}
          </p>
          <p className="price">
            <b>{lab ? "First module free" : "30 minutes free"}</b>
            {lab ? "then £5.99 a month, 3-month minimum" : "then £50 an hour"}
          </p>
          <a href={lab ? LAB : CALENDLY} className="btn btn-yellow">
            {lab ? "Try the first module free" : "Book my free 30 minutes"}
          </a>
        </aside>
      </article>
    </Page>
  );
};

export default ArticlePage;
