"use client";

import { Suspense, use, useEffect, useRef, type ReactNode } from "react";

/*
 * Defers hydration of below-the-fold client islands until they approach the
 * viewport. The server-rendered markup is untouched, so content is visible and
 * crawlable immediately; only the JavaScript that makes it interactive waits.
 *
 * Mechanism: a tiny sentinel (hydrated immediately) watches for intersection.
 * The island sits in a Suspense boundary that suspends during hydration until
 * the sentinel resolves a shared promise. React keeps the boundary dehydrated
 * (showing the server HTML) until then, and hydrates it afterwards.
 */

type Gate = { ready: boolean; promise: Promise<void>; open: () => void };
const gates = new Map<string, Gate>();

function getGate(id: string): Gate {
  let gate = gates.get(id);
  if (!gate) {
    let resolve!: () => void;
    const promise = new Promise<void>((r) => (resolve = r));
    gate = {
      ready: false,
      promise,
      open: () => {
        if (gate!.ready) return;
        gate!.ready = true;
        resolve();
      },
    };
    gates.set(id, gate);
  }
  return gate;
}

function Sentinel({ id, margin }: { id: string; margin: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const gate = getGate(id);
    const el = ref.current;
    if (gate.ready || !el) return;
    if (typeof IntersectionObserver === "undefined") {
      gate.open();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          gate.open();
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [id, margin]);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      style={{ position: "absolute", width: 1, height: 1, pointerEvents: "none" }}
    />
  );
}

function Gated({ id, children }: { id: string; children: ReactNode }) {
  // On the server (and once opened) render straight through; during client
  // hydration this suspends until the sentinel reports the island is near.
  if (typeof window !== "undefined") {
    const gate = getGate(id);
    if (!gate.ready) use(gate.promise);
  }
  return children;
}

export function HydrateWhenVisible({
  id,
  margin = "320px 0px",
  children,
}: {
  id: string;
  margin?: string;
  children: ReactNode;
}) {
  return (
    <>
      <Sentinel id={id} margin={margin} />
      <Suspense fallback={null}>
        <Gated id={id}>{children}</Gated>
      </Suspense>
    </>
  );
}
