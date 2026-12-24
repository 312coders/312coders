import type { FormTarget } from "../config";
import type { Status } from "../useGoogleForm";

function FormNote({ status, target }: { status: Status; target: FormTarget }) {
  return (
    <p className="note" role="status">
      {status === "failed" && "That didn't go through. Your answers are still here, so check your connection and try again."}
      {status === "unconnected" && (
        <>This form isn't open yet, so nothing was sent. You can <a href={target.fallback}>use our Google Form</a> for now.</>
      )}
    </p>
  );
}

export default FormNote;
