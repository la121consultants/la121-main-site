import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Page } from "@/site/Page";
import { EBOOKS_URL, EMAIL } from "@/site/links";

const EbookDownload = () => {
  const [ebook, setEbook] = useState<{ title: string; url: string }>();
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    document.title = "Download your eBook | LA121 Consultants";
    const session_id = new URLSearchParams(window.location.search).get("session_id");
    fetch(EBOOKS_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "download", session_id }),
    })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data) => {
        setEbook(data);
        // The file is sent as an attachment, so it downloads and this page stays open.
        window.location.href = data.url;
      })
      .catch(() => setFailed(true));
  }, []);

  return (
    <Page>
      <section className="band peach top stack" aria-live="polite">
        {ebook ? (
          <>
            <h1>Thank you. Your eBook is downloading</h1>
            <p className="lead">{ebook.title} will be in your downloads. Bookmark this page if you’d like to download it again later.</p>
            <a href={ebook.url} className="btn btn-big">Download it again</a>
            <Link to="/ebooks" className="link">Back to eBooks</Link>
          </>
        ) : failed ? (
          <>
            <h1>We couldn’t get your eBook</h1>
            <p className="lead">
              If you’ve paid, refresh this page to try again. If that doesn’t work, email{" "}
              <a href={`mailto:${EMAIL}`} className="link" style={{ padding: 0 }}>{EMAIL}</a> and we’ll send it to you.
            </p>
            <Link to="/ebooks" className="link">Back to eBooks</Link>
          </>
        ) : (
          <h1>Getting your eBook</h1>
        )}
      </section>
    </Page>
  );
};

export default EbookDownload;
