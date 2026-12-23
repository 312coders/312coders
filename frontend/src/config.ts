// Everything that changes between events lives here.

// Where the email signup goes. Leave `action` empty until the Google Form exists.
// For a Google Form, `action` ends in /formResponse and the field names look like "entry.123456".
export const SIGNUP = {
  action: "",
  emailField: "email",
  updatesField: "updates",
};

// Link to the "get listed" Google Form. Leave empty until it exists.
export const PROFILE_FORM_URL = "";

export const NEXT_EVENT = "The next meetup is in the works. Leave your email and we'll tell you when it's coming up.";
