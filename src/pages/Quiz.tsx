import { useState } from "react";
import { Link } from "react-router-dom";
import { Page } from "@/site/Page";
import { CALENDLY } from "@/site/links";

const questions = [
  { q: "What’s happening right now?", options: ["I don’t know what job to go for", "I’m applying but hearing nothing", "I get interviews but no offers", "Every job wants experience I don’t have", "I’ve been made redundant"] },
  { q: "How long has it been going on?", options: ["Less than a month", "One to three months", "More than three months"] },
  { q: "What have you tried? Pick any that apply", options: ["Changed my CV", "Used AI to help", "Asked someone for advice", "Nothing yet"] },
];
const USED_AI = 1;
const NOTHING = 3;

const results = [
  { head: "You need a direction before a new CV", text: "Start by ruling things out.", link: "How to change career when you don’t know what to do", to: "/career-change" },
  { head: "Something is going wrong early on", text: "Check your CV and the jobs you choose.", link: "Applied for lots of jobs and heard nothing?", to: "/no-replies" },
  { head: "Your CV is working", text: "Your examples need practice.", link: "AI interviews: what happens and how to prepare", to: "/ai-interviews" },
  { head: "You need proof you can show", text: "Start with what already counts.", link: "How to get a job with no experience", to: "/no-experience" },
  { head: "Get the facts first, then plan", text: "Your rights and your money come before your CV.", link: "Redundancy: your first two weeks", to: "/redundancy" },
];

const Quiz = () => {
  const [step, setStep] = useState(0);
  const [situation, setSituation] = useState(0);
  const [howLong, setHowLong] = useState(0);
  const [tried, setTried] = useState<number[]>([]);

  const pick = (n: number) => {
    if (step === 0) {
      setSituation(n);
      setStep(1);
    } else if (step === 1) {
      setHowLong(n);
      setStep(2);
    } else if (tried.includes(n)) {
      setTried(tried.filter((x) => x !== n));
    } else {
      setTried(n === NOTHING ? [NOTHING] : [...tried.filter((x) => x !== NOTHING), n]);
    }
  };

  const question = questions[step];
  const result = results[situation];

  return (
    <Page>
      <section className="band orange top">
        <div className="quiz">
          <h1>What’s stopping you getting hired?</h1>
          {question ? (
            <div className="panel">
              <p><strong>Question {step + 1} of 3</strong></p>
              <h2 aria-live="polite">{question.q}</h2>
              {question.options.map((label, n) => (
                <button key={label} type="button" className="choice" aria-pressed={step === 2 && tried.includes(n)} onClick={() => pick(n)}>
                  {label}
                </button>
              ))}
              {step === 2 && <button type="button" className="btn" onClick={() => setStep(3)}>See my result</button>}
              {step > 0 && <button type="button" className="btn-text" onClick={() => setStep(step - 1)}>Go back</button>}
            </div>
          ) : (
            <div className="panel" role="status">
              <h2>{result.head}</h2>
              <p className="lead">{result.text}</p>
              <p className="lead"><strong>Read this first:</strong> <Link to={result.to} className="link" style={{ display: "inline" }}>{result.link}</Link></p>
              {tried.includes(USED_AI) && (
                <p className="lead"><strong>You used AI, so this helps too:</strong> <Link to="/ai-cv" className="link" style={{ display: "inline" }}>How to use AI on your CV without sounding like AI</Link></p>
              )}
              {howLong === 2 && <p className="lead">You’ve been at this a while. Talking it through could save you time.</p>}
              <div className="row">
                <a href={CALENDLY} className="btn">Book my free 30 minutes</a>
                <strong>Then £50 an hour</strong>
              </div>
              <button type="button" className="btn-text" onClick={() => { setStep(0); setTried([]); }}>Start again</button>
            </div>
          )}
          <p>Free, and we don’t ask for your email.</p>
        </div>
      </section>
    </Page>
  );
};

export default Quiz;
