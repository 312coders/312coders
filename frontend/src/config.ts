// Everything that changes between events lives here.

export const NEXT_EVENT = "The next meetup is in the works. Leave your email and we'll tell you when it's coming up. It's free to come. You just buy your own beer.";

// Where breweries and bars reach us. Opens an email with the questions filled in. Swap in a Google Form link any time.
export const INVITE = `mailto:312coders@gmail.com?subject=${encodeURIComponent("Come to our place next")}&body=${encodeURIComponent(
  "Name of your place:\n\nAddress:\n\nBest nights for a group of 10 to 20:\n\nWifi and outlets?\n\nWould you like to treat us to a round? (Totally optional. We'll say so in the review.)\n\nCan we use your logo on 312coders.com? If yes, please attach it.\n",
)}`;

export type FormTarget = {
  // The Google Form's address ending in /formResponse. Leave it empty until `fields` is filled in.
  action: string;
  // Our field name -> Google's, which looks like "entry.123456".
  // To find them: open the form, ⋮ menu, "Get pre-filled link", answer everything, copy the link.
  fields: Record<string, string>;
  // The Google page people can use if our own form isn't connected.
  fallback: string;
};

const google = (id: string) => `https://docs.google.com/forms/d/e/${id}`;

export const SIGNUP: FormTarget = {
  action: `${google("1FAIpQLSc4iEKDhxnJTrk9HX2P4aKc05QpQwhP4HQOEDZSprO1AWVsaA")}/formResponse`,
  fields: { email: "entry.924012736", updates: "entry.620781775" },
  fallback: `${google("1FAIpQLSc4iEKDhxnJTrk9HX2P4aKc05QpQwhP4HQOEDZSprO1AWVsaA")}/viewform`,
};

export const GET_LISTED: FormTarget = {
  action: "",
  fields: {},
  fallback: `${google("1FAIpQLSdbeVugW2oqAGkFBInzpIrqNG4GF4aByKYXA4GRuxXYm1mYGQ")}/viewform`,
};

export const INTERVIEW: FormTarget = {
  action: "",
  fields: {},
  fallback: `${google("1FAIpQLSfBNJGOIFqScqKTXAj_h-GNsHu19ly2F3VSNHpFmcocFtH6rQ")}/viewform`,
};
