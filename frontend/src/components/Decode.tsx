import { useEffect, useRef, useState } from "react";

// Shows the text as ones and zeros for a moment, then settles left to right.
// The real letters stay in place underneath, so nothing on the page moves.
function Decode({ text }: { text: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [done, setDone] = useState(text.length);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      seen.disconnect();
      let n = -5;
      timer = window.setInterval(() => {
        setDone(Math.max(0, ++n));
        if (n >= text.length) clearInterval(timer);
      }, 55);
    }, { threshold: 0.6 });
    seen.observe(ref.current!);
    return () => { clearInterval(timer); seen.disconnect(); };
  }, [text]);

  return (
    <span ref={ref} className="decode">
      {done >= text.length
        ? text.split(/(312)/).map((part, i) => (part === "312" ? <span key={i} className="glitch" data-text="312">312</span> : part))
        : [...text].map((c, i) => (i < done || c === " " ? c : <span key={i} data-bit={Math.random() > 0.5 ? 1 : 0}>{c}</span>))}
    </span>
  );
}

export default Decode;
