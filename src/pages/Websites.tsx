import { Page } from "@/site/Page";
import RequestForm from "@/site/RequestForm";

const Websites = () => (
  <Page>
    <section className="band orange top stack">
      <h1>Need a website? From £199</h1>
      <p style={{ fontSize: 20, maxWidth: "34em" }}>
        We build websites for people starting out on their own: freelancers, side hustles, small businesses and anyone who needs a portfolio.
      </p>
      <a href="#quote" className="btn">Contact us for a quote</a>
    </section>
    <section id="quote" className="band peach cols">
      <div className="stack">
        <h2>Contact us for a quote</h2>
        <p className="lead">The final price depends on what you need. Tell us:</p>
        <ul className="dots">
          <li>What business you have</li>
          <li>Your current website, if you have one</li>
          <li>Roughly how many pages you need</li>
          <li>Whether you already have a name and logo</li>
          <li>When you’d like it ready</li>
        </ul>
      </div>
      <div style={{ flex: "1.3 1 340px" }}>
        <RequestForm kind="website" question="What do you need the website to do?" button="Contact us for a quote" />
      </div>
    </section>
  </Page>
);

export default Websites;
