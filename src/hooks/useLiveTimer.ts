import { useEffect, useState } from "react";
import { formatDuration } from "../lib/time";

export const useLiveTimer = (getSeconds: () => number) => {
  const [display, setDisplay] = useState("00:00:00");

  useEffect(() => {
    const update = () => setDisplay(formatDuration(getSeconds()));
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, [getSeconds]);

  return display;
};
