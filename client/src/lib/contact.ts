// The one place to change the contact address shown on the site.
// (client/index.html also lists it, in the search engine data.)
export const CONTACT_EMAIL = "sjakubiak@gmail.com";

export function mailto(subject?: string) {
  return subject
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}`
    : `mailto:${CONTACT_EMAIL}`;
}
