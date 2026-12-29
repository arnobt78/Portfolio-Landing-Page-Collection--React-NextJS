import { useState } from "react";

const email = "contact@arnobmahmud.com";

export default function CopyEmailButton() {
  const [message, setMessage] = useState("Copy Email Address");

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setMessage("Email copied!");
    } catch {
      setMessage("Copy unavailable — email us below");
    }
  };

  return (
    <div className="text-center">
      <button type="button" onClick={copyToClipboard} className="btn hover-animation" aria-live="polite">
        {message}
      </button>
      <a className="block mt-2 text-sm underline" href={`mailto:${email}`}>{email}</a>
    </div>
  );
}
