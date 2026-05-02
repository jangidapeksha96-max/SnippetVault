import { useEffect, useState } from "react";

function Toast() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handler = () => {
      setShow(true);
      setTimeout(() => setShow(false), 2000);
    };

    window.addEventListener("show-toast", handler);
    return () => window.removeEventListener("show-toast", handler);
  }, []);

  return (
    <div className={`toast ${show ? "show" : ""}`}>
      Copied to clipboard ✅
    </div>
  );
}

export default Toast;