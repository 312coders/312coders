import { useState } from "react";
import type { FormTarget } from "./config";

export type Status = "idle" | "sending" | "done" | "failed" | "unconnected";
export const OTHER = "__other_option__"; // Google's own name for a ticked "Other" box

export function useGoogleForm(target: FormTarget) {
  const [status, setStatus] = useState<Status>("idle");

  async function send(answers: FormData) {
    const names = [...new Set(answers.keys())].map((name) => name.replace(/\.other$/, ""));
    // Never tell someone "sent" if one of their answers has nowhere to go.
    if (!target.action || names.some((name) => !target.fields[name])) return setStatus("unconnected");

    setStatus("sending");
    const data = new FormData();
    answers.forEach((value, name) => {
      const other = name.endsWith(".other");
      const field = target.fields[name.replace(/\.other$/, "")];
      if (value) data.append(other ? `${field}.other_option_response` : field, value);
    });
    try {
      // Google Forms doesn't allow cross-site replies, so we can only tell that the request went out.
      await fetch(target.action, { method: "POST", mode: "no-cors", body: data });
      setStatus("done");
    } catch {
      setStatus("failed");
    }
  }

  return { status, send };
}
