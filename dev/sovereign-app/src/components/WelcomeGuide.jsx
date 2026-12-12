import { useEffect, useRef } from "react";

const STEPS = [
  {
    title: "Complete your daily quests",
    text: "Your main activity. Check off each quest as you finish it in real life to earn XP. Tap the ? on a quest to see what it involves. Quests reset every day.",
  },
  {
    title: "Level up",
    text: "XP fills the green bar at the top of the page. Fill it to reach the next level.",
  },
  {
    title: "Climb the skill tree",
    text: "When you can perform a skill, open the Skill Tree, select it, and mark it as mastered. Mastering a skill unlocks the harder ones above it.",
  },
];

// A short walkthrough of how Sovereign works, shown on a first visit and
// reopened from the menu's "How it works" item.
export default function WelcomeGuide({ onClose }) {
  const closeRef = useRef(null);

  // Move focus into the guide, and let Escape close it.
  useEffect(() => {
    closeRef.current?.focus();
    const handleKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="guide-title"
        className="relative w-full max-w-lg p-10 bg-neutral-950 border border-neutral-600 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h2
          id="guide-title"
          className="font-heading text-3xl text-blue-500 text-center tracking-wide mb-8"
        >
          How Sovereign works
        </h2>
        <ol className="flex flex-col gap-6">
          {STEPS.map((step, i) => (
            <li key={step.title} className="flex gap-4">
              <span className="font-heading text-2xl text-blue-400 w-6 shrink-0">{i + 1}</span>
              <div className="flex flex-col gap-1">
                <span className="font-heading text-lg text-white">{step.title}</span>
                <span className="font-cambria text-neutral-400">{step.text}</span>
              </div>
            </li>
          ))}
        </ol>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="mt-10 w-full border border-blue-500 text-blue-400 px-6 py-3 font-heading uppercase tracking-widest hover:bg-blue-900/50 transition-colors"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
