"use client";

import { useEffect, useRef } from "react";
import { motion, useInView, animate } from "framer-motion";

function Counter({ from, to, suffix, title }: { from: number; to: number; suffix: string, title: string }) {
  const nodeRef = useRef<HTMLParagraphElement>(null);
  const inView = useInView(nodeRef, { once: true, amount: 0.5 });

  useEffect(() => {
    if (inView) {
      const node = nodeRef.current;
      if (node) {
        const controls = animate(from, to, {
          duration: 2.5,
          ease: "easeOut",
          onUpdate(value) {
            node.textContent = value.toFixed(0) + suffix;
          },
        });
        return () => controls.stop();
      }
    }
  }, [from, to, inView, suffix]);

  return (
    <div className="flex flex-col items-center justify-center group">
      <p ref={nodeRef} className="text-5xl md:text-7xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400 mb-2 drop-shadow-lg">
        {from}{suffix}
      </p>
      <p className="text-xs md:text-sm text-amber-500 uppercase tracking-[0.3em] group-hover:text-amber-400 transition-colors">
        {title}
      </p>
    </div>
  );
}

export default function StatsSection() {
  return (
    <section id="stats" className="relative w-full py-24 mb-10 bg-[#050510] border-t border-white/5">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-around gap-12 md:gap-0">
        <Counter from={0} to={1100} suffix="+" title="Episodes/Chapters" />
        <Counter from={0} to={530} suffix="M+" title="Copies Sold" />
        <Counter from={0} to={26} suffix="" title="Years of Adventure" />
      </div>
    </section>
  );
}
