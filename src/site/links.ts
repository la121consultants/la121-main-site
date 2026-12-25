export const SITE = "https://www.la121consultants.co.uk";
export const CALENDLY = "https://calendly.com/la121consultants/30min";
export const LAB = "https://lab.la121consultants.co.uk/";
export const EMAIL = "admin@la121consultants.co.uk";
export const PRIVACY = "https://drive.google.com/file/d/14R05lJRpU6LlUONPYfmlqMw2yEuhCRn4/view?usp=drive_link";

/** Saves the request and emails it to admin. Source: lab-backend/website-request */
export const REQUEST_URL =
  import.meta.env.VITE_REQUEST_URL || "https://iklfateashawdziisnoa.supabase.co/functions/v1/website-request";

/** Takes eBook payments and gives buyers their download. Source: lab-backend/website-ebooks */
export const EBOOKS_URL =
  import.meta.env.VITE_EBOOKS_URL || "https://iklfateashawdziisnoa.supabase.co/functions/v1/website-ebooks";
