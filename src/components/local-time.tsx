"use client";

import { useEffect, useState } from "react";

type LocalTimeProps = {
  timeZone: string;
  label: string;
};

export function LocalTime({ timeZone, label }: LocalTimeProps) {
  const [time, setTime] = useState("--:--");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
      timeZone,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();

    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, [timeZone]);

  return (
    <span title={`Local time in ${label}`} suppressHydrationWarning>
      {time}
    </span>
  );
}
