"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useInView, useReducedMotion } from "motion/react";
import { CheckIcon, CursorIcon } from "@phosphor-icons/react";
import { useCases } from "@/data/digital-brain";
import { spring } from "@/lib/motion";
import { MockWindow } from "./MockWindow";

const mock = useCases.scoping.mock;
const ROW = 31; // 16px row + 15px gap
const ROWS = 4;
/** Step up one row, hold, repeat; ends exactly one list-length up so the loop is seamless. */
const steps = Array.from({ length: ROWS }, (_, i) => [-i * ROW, -i * ROW]).flat().concat(-ROWS * ROW);
const times = Array.from({ length: ROWS }, (_, i) => [i / ROWS, (i + 0.75) / ROWS]).flat().concat(1);

const Bars = ({ align = "start" }: { align?: "start" | "end" }) => (
  <span className={`flex flex-1 flex-col gap-[5px] ${align === "end" ? "items-end" : "items-start"}`}>
    <i className="h-[5px] w-[30px] rounded-sm bg-paper" />
    <i className="h-[5px] w-[51px] max-w-full rounded-sm bg-paper/40" />
    <i className="h-[5px] w-[43px] max-w-full rounded-sm bg-paper/40" />
  </span>
);

/**
 * "Analysing your orders": a checklist ticks upwards while a collaborator's
 * cursor hops between two option tiles (the hovered tile lights up).
 * Transform/opacity only; paused off-screen and static under reduced motion.
 */
export function ScopingMock() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [second, setSecond] = useState(false);
  const run = visible && !reduce;

  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setSecond((s) => !s), 2200);
    return () => clearInterval(id);
  }, [run]);

  return (
    <div ref={ref} className="flex w-full justify-center">
      <MockWindow label={mock.alt}>
        <div className="relative flex min-h-0 flex-1 items-start gap-2.5 px-4 pt-5 pb-[30px] @[400px]:gap-3.5 @[400px]:px-[30px]">
          <div className="flex min-w-0 flex-1 flex-col gap-5 rounded-[4px] bg-paper/20 p-3.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)] @[400px]:p-5">
            <p className="text-small leading-4 tracking-normal">{mock.heading}</p>
            <div className="h-[47px] shrink-0 overflow-hidden">
              <motion.ul
                className="flex flex-col gap-[15px]"
                animate={run ? { y: steps } : { y: 0 }}
                transition={run ? { duration: 6, times, ease: "easeInOut", repeat: Infinity } : { duration: 0 }}
              >
                {Array.from({ length: ROWS * 2 }, (_, i) => (
                  <li key={i} className="flex h-4 items-center gap-2.5">
                    <CheckIcon size={16} />
                    <span className="flex flex-col gap-[5px]">
                      <i className="h-[5px] w-[30px] rounded-sm bg-paper" />
                      <i className="h-[5px] w-[71px] rounded-sm bg-paper/40" />
                    </span>
                  </li>
                ))}
              </motion.ul>
            </div>
            <i className="block h-[27px] shrink-0 rounded-sm bg-paper" />
          </div>

          <div className="flex w-[34%] shrink-0 flex-col gap-2.5 @[400px]:w-[156px]">
            {mock.thumbs.map((src, i) => (
              <div
                key={src}
                className={`relative flex h-[52px] items-center gap-2.5 p-2.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.5)] ${i === 1 ? "flex-row-reverse" : ""}`}
              >
                <i className="absolute inset-0 bg-paper/15" />
                <motion.i
                  className="absolute inset-0 bg-paper/45"
                  initial={false}
                  animate={{ opacity: (i === 1) === second ? 1 : 0 }}
                  transition={spring.ui}
                />
                <span className="relative hidden flex-1 @[400px]:flex">
                  <Bars align={i === 1 ? "end" : "start"} />
                </span>
                <Image
                  src={src}
                  alt=""
                  width={37}
                  height={32}
                  className="relative h-8 w-full object-cover @[400px]:w-[37px]"
                />
              </div>
            ))}
          </div>

          {/* Collaborator cursor */}
          <motion.div
            className="absolute top-[51px] left-[58%] z-10 @[400px]:left-[76%]"
            initial={false}
            animate={second ? { x: -12, y: 82 } : { x: 0, y: 0 }}
            transition={spring.slow}
          >
            <CursorIcon size={24} weight="fill" />
            <span className="absolute top-5 left-[21px] rounded-full bg-paper/10 px-3 py-1 text-[0.8125rem] leading-[22px] backdrop-blur-[8px]">
              {mock.cursor}
            </span>
          </motion.div>
        </div>
      </MockWindow>
    </div>
  );
}
