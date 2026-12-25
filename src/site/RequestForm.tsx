import { useRef, useState, type FormEvent } from "react";
import { EMAIL, PRIVACY, REQUEST_URL } from "./links";

export type RequestKind = "support" | "cv" | "website" | "ebook";

interface Props {
  kind: RequestKind;
  question: string;
  button: string;
  /** Fills in the last box to start with */
  need?: string;
}

const RequestForm = ({ kind, question, button, need }: Props) => {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const opened = useRef(Date.now());

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const problem = !value("name")
      ? "Please add your name."
      : !/^\S+@\S+\.\S+$/.test(value("email"))
        ? "Please add a valid email so we can reply."
        : !value("need")
          ? "Please tell us what you need."
          : "";
    setError(problem);
    if (problem) return;

    setState("sending");
    try {
      const res = await fetch(REQUEST_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind,
          name: value("name"),
          email: value("email"),
          phone: value("phone"),
          need: value("need"),
          company: value("company"),
          page: window.location.pathname,
          seconds: Math.round((Date.now() - opened.current) / 1000),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setState("sent");
    } catch {
      setState("idle");
      setError(`Sorry, that didn’t send. Please try again, or email ${EMAIL}.`);
    }
  };

  if (state === "sent")
    return (
      <div role="status" className="done">
        <h3>Thank you, we’ve got your request</h3>
        <p>We’ll reply by email.</p>
      </div>
    );

  return (
    <form className="form" onSubmit={submit} noValidate>
      <label>
        Your name
        <input name="name" type="text" autoComplete="name" maxLength={100} required />
      </label>
      <label>
        Your email
        <input name="email" type="email" autoComplete="email" maxLength={200} required />
      </label>
      <label>
        Your phone number (optional)
        <input name="phone" type="tel" autoComplete="tel" maxLength={30} />
      </label>
      <label>
        {question}
        <textarea name="need" rows={4} defaultValue={need} maxLength={2000} required />
      </label>
      {/* Hidden from people. Bots fill it in and are ignored. */}
      <label className="hp" aria-hidden="true">
        Company
        <input name="company" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      {error && <p role="alert">{error}</p>}
      <p className="small">
        We only use your details to reply to you. Read our <a href={PRIVACY}>privacy policy</a>.
      </p>
      <div>
        <button type="submit" className="btn" disabled={state === "sending"}>
          {state === "sending" ? "Sending" : button}
        </button>
      </div>
    </form>
  );
};

export default RequestForm;
