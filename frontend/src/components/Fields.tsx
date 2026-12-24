import { useId } from "react";
import { OTHER } from "../useGoogleForm";
import Star from "./Star";

type TextProps = {
  name: string;
  label: string;
  hint?: string;
  required?: boolean;
  long?: boolean;
  type?: "text" | "email";
  inputMode?: "url";
  autoComplete?: string;
  placeholder?: string;
};

export function TextField({ name, label, hint, required, long, type = "text", ...rest }: TextProps) {
  const id = useId();
  const shared = { id, name, required, className: "input", "aria-describedby": hint ? `${id}-hint` : undefined };
  return (
    <div className="field">
      <label htmlFor={id}>{label}{!required && <span className="optional"> optional</span>}</label>
      {hint && <p className="hint" id={`${id}-hint`}>{hint}</p>}
      {long ? <textarea {...shared} rows={3} placeholder={rest.placeholder} /> : <input {...shared} type={type} {...rest} />}
    </div>
  );
}

type ChoiceProps = {
  name: string;
  label: string;
  options: string[];
  many?: boolean;
  required?: boolean;
  other?: boolean; // adds a "Something else" choice; the page shows its text box when it's ticked
};

export function Choices({ name, label, options, many, required, other }: ChoiceProps) {
  const type = many ? "checkbox" : "radio";
  const all = [...options.map((o) => ({ value: o, text: o })), ...(other ? [{ value: OTHER, text: "Something else" }] : [])];
  return (
    <fieldset className="field">
      <legend>{label}{!required && <span className="optional"> optional</span>}</legend>
      {many && <p className="hint">Pick as many as you like.</p>}
      <div className="chips" data-pick-one={many && required ? "" : undefined}>
        {all.map((o) => (
          <label className="chip" key={o.value}>
            <input type={type} name={name} value={o.value} required={!many && required} />
            <Star />
            <span>{o.text}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
