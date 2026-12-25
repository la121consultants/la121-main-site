import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Page } from "@/site/Page";
import RequestForm from "@/site/RequestForm";

const SignUp = () => {
  const { search } = useLocation();
  const [cv, setCv] = useState(false);
  // Read after mounting: the built page is the same file for both versions.
  useEffect(() => setCv(new URLSearchParams(search).get("for") === "cv"), [search]);

  return (
    <Page>
      <section className="band peach top cols">
        <div className="stack">
          <h1>{cv ? "Get your CV revamped for £50" : "Sign up for personalised support"}</h1>
          <p className="lead">
            {cv
              ? "Tell us about the jobs you’re going for. We’ll reply by email to ask for your CV and arrange payment."
              : "Tell us what would help with your job search. We’ll tailor it to you and reply by email."}
          </p>
        </div>
        <div style={{ flex: "1.3 1 340px" }}>
          <RequestForm
            key={cv ? "cv" : "support"}
            kind={cv ? "cv" : "support"}
            question={cv ? "What jobs are you going for?" : "What do you need help with?"}
            button={cv ? "Revamp my CV" : "Sign me up"}
          />
        </div>
      </section>
    </Page>
  );
};

export default SignUp;
