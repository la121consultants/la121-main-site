import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Page } from "@/site/Page";
import RequestForm, { type RequestKind } from "@/site/RequestForm";

const versions = {
  support: {
    title: "Sign up for personalised support",
    text: "Tell us what would help with your job search. We’ll tailor it to you and reply by email.",
    question: "What do you need help with?",
    button: "Sign me up",
  },
  cv: {
    title: "Get your CV revamped for £50",
    text: "Tell us about the jobs you’re going for. We’ll reply by email to ask for your CV and arrange payment.",
    question: "What jobs are you going for?",
    button: "Revamp my CV",
  },
  ebook: {
    title: "Order an eBook",
    text: "We’ll reply by email with how to pay, then send you your eBook.",
    question: "Which eBook would you like?",
    button: "Send my order",
  },
} satisfies Partial<Record<RequestKind, unknown>>;

const SignUp = () => {
  const { search } = useLocation();
  const [kind, setKind] = useState<keyof typeof versions>("support");
  const [need, setNeed] = useState("");

  // Read after mounting: the built page is the same file for every version.
  useEffect(() => {
    const params = new URLSearchParams(search);
    const wanted = params.get("for");
    setKind(wanted === "cv" || wanted === "ebook" ? wanted : "support");
    setNeed(wanted === "ebook" ? (params.get("title") ?? "") : "");
  }, [search]);

  const { title, text, question, button } = versions[kind];

  return (
    <Page>
      <section className="band peach top cols">
        <div className="stack">
          <h1>{title}</h1>
          <p className="lead">{text}</p>
        </div>
        <div style={{ flex: "1.3 1 340px" }}>
          <RequestForm key={kind + need} kind={kind} question={question} button={button} need={need} />
        </div>
      </section>
    </Page>
  );
};

export default SignUp;
