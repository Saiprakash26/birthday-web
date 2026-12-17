"use client";
import { useEffect, useState } from "react";
import { config } from "./lib/config";
import FloatingHearts from "./components/FloatingHearts";
import ClickHearts from "./components/ClickHearts";
import CountdownScreen from "./components/CountdownScreen";
import GiftScreen from "./components/GiftScreen";
import BirthdayScreen from "./components/BirthdayScreen";
export default function Page() {
  const [target, setTarget] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  const [opened, setOpened] = useState(false);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    let t = new Date(config.birthday).getTime();
    // Testing: /?test=10  -> 10 sec countdown | /?preview=1 -> direct reveal
    const test = p.get("test");
    if (test) t = Date.now() + Number(test) * 1000;
    if (p.get("preview")) t = Date.now() - 1000;
    setTarget(t);
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, []);

  const remaining = target === null ? 1 : target - now;

  return (
    <div className="sky relative min-h-screen">
      <FloatingHearts />
      <ClickHearts />
      {target === null ? null : remaining > 0 ? (
        <CountdownScreen remaining={remaining} />
      ) : !opened ? (
        <GiftScreen onOpen={() => setOpened(true)} />
      ) : (
        <BirthdayScreen />
      )}
    </div>
  );
}
