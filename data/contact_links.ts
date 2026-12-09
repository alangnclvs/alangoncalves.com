// The ways to reach Alan, one row each in Contact.

export type ContactLink = {
  label: string;
  /** What the row shows: the address itself, lowercase so it reads and copies as written. */
  value: string;
  href: string;
  /** What the row's right edge shows: a copy button for the email, an arrow for the rest. */
  action: { kind: "copy"; text: string } | { kind: "external" } | { kind: "download" };
};

export const EMAIL = "alangnclvs@outlook.com";

export const contactLinks: ContactLink[] = [
  { label: "Email", value: EMAIL, href: `mailto:${EMAIL}`, action: { kind: "copy", text: EMAIL } },
  { label: "LinkedIn", value: "linkedin.com/in/alangnclvs", href: "https://www.linkedin.com/in/alangnclvs", action: { kind: "external" } },
  { label: "GitHub", value: "github.com/alangnclvs", href: "https://github.com/alangnclvs", action: { kind: "external" } },
  { label: "CV", value: "alan-goncalves-cv.pdf", href: "/alan-goncalves-cv.pdf", action: { kind: "download" } },
];
