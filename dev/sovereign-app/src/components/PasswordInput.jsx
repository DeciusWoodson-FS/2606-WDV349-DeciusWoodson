import { useState } from "react";

// A password field with a Show/Hide button, so people can check what they typed.
// Place it inside a `relative` container; the button sits on the right edge of
// the field. Every other prop (value, onChange, placeholder...) goes to the input.
export default function PasswordInput({ className = "", ...inputProps }) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <input {...inputProps} type={visible ? "text" : "password"} className={`${className} pr-24`} />
      <button
        type="button"
        onClick={() => setVisible((v) => !v)}
        aria-pressed={visible}
        aria-label={visible ? "Hide password" : "Show password"}
        className="absolute right-6 top-1/2 -translate-y-1/2 z-40 px-2 py-1 font-cambria text-sm tracking-wide text-neutral-400 hover:text-white focus-visible:text-white transition-colors"
      >
        {visible ? "Hide" : "Show"}
      </button>
    </>
  );
}
