// Everything that changes between events lives here.

// Where the email signup goes. Leave `action` empty until the Google Form exists.
// For a Google Form, `action` ends in /formResponse and the field names look like "entry.123456".
export const SIGNUP = {
  action: "", // https://docs.google.com/forms/d/e/1FAIpQLSc4iEKDhxnJTrk9HX2P4aKc05QpQwhP4HQOEDZSprO1AWVsaA/formResponse
  emailField: "email",
  updatesField: "updates",
};

// Link to the "get listed" Google Form.
export const PROFILE_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdbeVugW2oqAGkFBInzpIrqNG4GF4aByKYXA4GRuxXYm1mYGQ/viewform";

// Link to the member interview Google Form.
export const INTERVIEW_FORM_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSfBNJGOIFqScqKTXAj_h-GNsHu19ly2F3VSNHpFmcocFtH6rQ/viewform";

export const NEXT_EVENT = "The next meetup is in the works. Leave your email and we'll tell you when it's coming up.";
