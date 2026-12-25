import { useRef, useState, type FormEvent } from "react";
import { EMAIL, PRIVACY } from "./links";
import { sendRequest, type RequestKind } from "./sendRequest";

interface Props {
  kind: RequestKind;
  question: string;
  button: string;
}

const RequestForm = ({ kind, question, button }: Props) => {
  const [state, setState] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState("");
  const [noSite, setNoSite] = useState(false);
  const forWebsite = kind === "website";
  const opened = useRef(Date.now());

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const value = (name: string) => String(data.get(name) ?? "").trim();
    const problem = !value("name")
      ? "Please add your name."
      : !/^\S+@\S+\.\S+$/.test(value("email"))
        ? "Please add a valid email so we can reply."
        : forWebsite && !value("business")
          ? "Please tell us what business you have."
          : forWebsite && !noSite && !value("current")
            ? "Please add your current website, or tick that you don’t have one yet."
            : !value("need")
              ? "Please tell us what you need."
              : "";
    setError(problem);
    if (problem) return;

    const need = forWebsite
      ? `Business: ${value("business")}\nCurrent website: ${noSite ? "None yet" : value("current")}\n\nWhat they need:\n${value("need")}`
      : value("need");

    setState("sending");
    try {
      await sendRequest(
        { kind, name: value("name"), email: value("email"), phone: value("phone"), need, company: value("extra") },
        opened.current,
      );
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
      {forWebsite && (
        <>
          <label>
            What business do you have?
            <input name="business" type="text" placeholder="For example, a cleaning company in Essex" maxLength={200} required />
          </label>
          <label>
            Your current website address
            <input name="current" type="text" inputMode="url" autoComplete="url" autoCapitalize="none" maxLength={300} disabled={noSite} />
          </label>
          <label className="tick">
            <input name="nosite" type="checkbox" checked={noSite} onChange={(e) => setNoSite(e.target.checked)} />
            I don’t have a website yet
          </label>
        </>
      )}
      <label>
        {question}
        <textarea name="need" rows={4} maxLength={2000} required />
      </label>
      {/* Hidden from people. Bots fill it in and are ignored. */}
      <label className="hp" aria-hidden="true">
        Leave this empty
        <input name="extra" type="text" tabIndex={-1} autoComplete="off" />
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
