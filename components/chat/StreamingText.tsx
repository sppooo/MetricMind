"use client";

import { useEffect, useState } from "react";

interface Props {
  text: string;
}

export default function StreamingText({
  text,
}: Props) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {

    let i = 0;

    setDisplayed("");

    const timer = setInterval(() => {

      i++;

      setDisplayed(text.slice(0, i));

      if (i >= text.length) {

        clearInterval(timer);

      }

    }, 15);

    return () => clearInterval(timer);

  }, [text]);

  return (
    <p className="leading-8 whitespace-pre-wrap text-white">
      {displayed}
      <span className="animate-pulse text-cyan-400">▋</span>
    </p>
  );
}