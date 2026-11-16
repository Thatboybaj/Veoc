"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { FadersHorizontalIcon, MicrophoneIcon, PaperPlaneTiltIcon } from "@phosphor-icons/react";
import { useCases } from "@/data/digital-brain";
import { spring } from "@/lib/motion";
import { LogoMark } from "../../ui/LogoMark";
import { MockWindow } from "./MockWindow";

const mock = useCases.growth.mock;
const ring = "shadow-[inset_0_0_0_1px_rgb(255_255_255/0.9)]";
const ringSoft = "shadow-[inset_0_0_0_1px_rgb(255_255_255/0.4)]";
const round = `flex size-[29px] shrink-0 items-center justify-center rounded-full ${ring}`;
/** Empty → assistant message → user message → … (measured on the reference: ~2 s each) */
const PHASES = mock.messages.length + 1;
const HOLD = 2200;

/** Letters rise out of a blur one after another. */
function TypedText({ text }: { text: string }) {
  let index = 0;
  return (
    <span className="whitespace-nowrap">
      {text.split(" ").map((word, w) => (
        <span key={w} className="inline-block whitespace-pre">
          {[...word].map((char) => {
            const i = index++;
            return (
              <motion.span
                key={i}
                className="inline-block"
                initial={{ opacity: 0, y: 10, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ ...spring.enter, delay: i * 0.04 }}
              >
                {char}
              </motion.span>
            );
          })}
          {(index++, " ")}
        </span>
      ))}
    </span>
  );
}

/**
 * Chat window: an assistant question and a user reply take turns above the
 * prompt box. Paused off-screen; under reduced motion the first message is
 * simply shown.
 */
export function ChatMock() {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInView(ref, { amount: 0.3 });
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState(0);
  const run = visible && !reduce;

  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setPhase((p) => (p + 1) % PHASES), HOLD);
    return () => clearInterval(id);
  }, [run]);

  const message = reduce ? mock.messages[0] : mock.messages[phase - 1];

  return (
    <div ref={ref} className="flex w-full justify-center">
      <MockWindow label={mock.alt}>
        <div className="flex flex-1 flex-col gap-5 px-4 pt-5 pb-[30px] @[400px]:px-[26px]">
          <div className="h-[39px]">
            <AnimatePresence mode="wait">
              {message && (
                <motion.div
                  key={message.text}
                  className={`flex items-center gap-1.5 ${message.from === "user" ? "flex-row-reverse" : ""}`}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: 0.2 } }}
                  transition={spring.ui}
                >
                  <span className={`flex size-[38px] shrink-0 items-center justify-center rounded-full bg-paper/10 ${ringSoft}`}>
                    {message.from === "ai" ? (
                      <LogoMark className="h-[15px] w-auto" />
                    ) : (
                      <Image src={mock.avatar} alt="" width={30} height={30} className="size-[30px] rounded-full object-cover" />
                    )}
                  </span>
                  <span
                    className={`flex h-[38px] min-w-0 items-center overflow-hidden px-4 text-caption leading-[18px] font-medium tracking-[-0.4px] ${ring} ${
                      message.from === "ai" ? "rounded-full rounded-bl-none" : "rounded-full rounded-br-none"
                    }`}
                  >
                    <TypedText text={message.text} />
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-1 flex-col justify-between rounded-[4px] bg-paper/20 px-5 pt-2.5 pb-5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.2)]">
            <div className="flex items-center justify-between gap-2.5">
              <span className="text-small leading-4 tracking-normal">{mock.placeholder}</span>
              <span className={round}>
                <PaperPlaneTiltIcon size={11} />
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-[9px]">
                <span className={round}>
                  <PaperPlaneTiltIcon size={11} />
                </span>
                <span className={`flex h-[29px] items-center gap-1 rounded-full px-3 ${ring}`}>
                  <FadersHorizontalIcon size={11} />
                  <span className="text-caption leading-[18px] font-semibold tracking-[-0.4px] opacity-55">{mock.tools}</span>
                </span>
              </span>
              <span className={round}>
                <MicrophoneIcon size={13} />
              </span>
            </div>
          </div>
        </div>
      </MockWindow>
    </div>
  );
}
