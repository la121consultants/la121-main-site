import { REQUEST_URL } from "./links";

export type RequestKind = "support" | "cv" | "website" | "work" | "partner";

export interface Request {
  kind: RequestKind;
  name: string;
  email: string;
  phone: string;
  need: string;
  /** Hidden field that only bots fill in */
  company?: string;
}

/** Saves a form and emails it to admin. Throws if it wasn't saved. */
export const sendRequest = async (request: Request, openedAt: number) => {
  const res = await fetch(REQUEST_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...request,
      page: window.location.pathname,
      seconds: Math.round((Date.now() - openedAt) / 1000),
    }),
  });
  if (!res.ok) throw new Error(String(res.status));
};
