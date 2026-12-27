"use client";

import { useEffect, useState } from "react";
import styles from "./office-life.module.css";

// 사이트 안에서 다른 페이지에 다녀와도 다시 재생하지 않는다. 새로고침하면 초기화된다.
let played = false;

export function LoungeTitle() {
  const [animate] = useState(() => !played);
  useEffect(() => { played = true; }, []);

  return (
    <h1 id="agent-office-title" className="mb-2 text-center text-lg font-bold tracking-tight sm:text-xl">
      <span className={animate ? styles.titleSweep : undefined}>
        <span className="mr-2 text-primary" aria-hidden>✦</span>에이전트 라운지
      </span>
    </h1>
  );
}
