"use client";

import { useEffect, useState } from "react";
import Loader from "./Loader";

export default function ClientWrapper({ children }) {
  // null = not checked yet, true = show loader, false = show site
  const [loading, setLoading] = useState(null);

  useEffect(() => {
    if (sessionStorage.getItem("loaderPlayed")) {
      setLoading(false);
      return;
    }

    setLoading(true);

    const t = setTimeout(() => {
      // saved only after it has actually played
      sessionStorage.setItem("loaderPlayed", "true");
      setLoading(false);
    }, 4800); // 4s animation + 0.8s fade

    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div
        style={{
          opacity: loading === false ? 1 : 0,
          transition: "opacity 0.6s ease",
        }}
      >
        {children}
      </div>

      {loading === true && <Loader />}
    </>
  );
}