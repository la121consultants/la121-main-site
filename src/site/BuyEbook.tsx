import { useEffect, useState } from "react";
import { EBOOKS_URL, EMAIL } from "./links";

interface Props {
  /** The eBook's id in lab-backend/website-ebooks */
  id: string;
  label: string;
  className?: string;
}

/** Opens Stripe's payment page. After paying, people land on /ebook-download. */
export const BuyEbook = ({ id, label, className = "btn" }: Props) => {
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  // Coming back from Stripe with the back button can show this page as it was left.
  useEffect(() => {
    const reset = () => setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  const buy = async () => {
    setBusy(true);
    setFailed(false);
    try {
      const res = await fetch(EBOOKS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "buy", ebook: id }),
      });
      const { url } = await res.json();
      if (!url) throw new Error(String(res.status));
      window.location.href = url;
    } catch {
      setBusy(false);
      setFailed(true);
    }
  };

  return (
    <>
      <button type="button" className={className} onClick={buy} disabled={busy}>
        {busy ? "Opening payment" : label}
      </button>
      {failed && <p role="alert">Sorry, the payment page didn’t open. Please try again, or email {EMAIL}.</p>}
    </>
  );
};
