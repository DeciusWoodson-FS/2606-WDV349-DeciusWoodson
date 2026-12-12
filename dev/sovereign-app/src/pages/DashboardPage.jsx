import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import NavMenu from "../components/NavMenu";
import WelcomeGuide from "../components/WelcomeGuide";
import { useApi } from "../hooks/useApi";
import { completeQuest, fetchMe, fetchNodes, fetchQuests } from "../lib/api";
import { authClient, displayNameOf } from "../lib/authClient";

const MS_PER_DAY = 24 * 60 * 60 * 1000;
// Remembers, in this browser, that the user has already seen the welcome guide.
const GUIDE_SEEN_KEY = "sovereign.guideSeen";

// Counts calendar days, so something done late last night reads as "Yesterday".
function daysAgoLabel(date) {
  const startOfDay = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const days = Math.round(
    (startOfDay(new Date()) - startOfDay(new Date(date))) / MS_PER_DAY
  );
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    data: me,
    loading: meLoading,
    error: meError,
    reload: reloadMe,
  } = useApi(fetchMe);
  const {
    data: quests,
    loading: questsLoading,
    error: questsError,
    reload: reloadQuests,
  } = useApi(fetchQuests);
  const { data: nodes, error: nodesError } = useApi(fetchNodes);
  const { data: session } = authClient.useSession();
  const [completingId, setCompletingId] = useState(null);
  const [completeError, setCompleteError] = useState(null);
  const [expandedQuestId, setExpandedQuestId] = useState(null);
  // The guide opens on a first visit, or when chosen from the menu's "How it works".
  const [firstVisit, setFirstVisit] = useState(() => !localStorage.getItem(GUIDE_SEEN_KEY));
  const showGuide = firstVisit || location.state?.showGuide === true;

  const closeGuide = () => {
    localStorage.setItem(GUIDE_SEEN_KEY, "true");
    setFirstVisit(false);
    if (location.state?.showGuide) navigate(location.pathname, { replace: true, state: null });
  };

  // Only one quest saves at a time, since the API rejects simultaneous changes.
  const handleCompleteQuest = async (quest) => {
    if (quest.completed || completingId) return;
    setCompletingId(quest.id);
    setCompleteError(null);
    try {
      await completeQuest(quest.id);
      await Promise.all([reloadMe(), reloadQuests()]);
    } catch (err) {
      setCompleteError(err.message);
    } finally {
      setCompletingId(null);
    }
  };

  const xpPercent = me ? Math.min(100, Math.round((me.xp / me.xpToNextLevel) * 100)) : 0;
  const questMessage = completeError || questsError;
  const questsDone = quests?.filter((q) => q.completed).length ?? 0;

  // Nodes come back sorted by key, so the first available one is the earliest unlocked skill.
  const masteredCount = nodes?.filter((n) => n.status === "mastered").length ?? 0;
  const nextSkill = nodes?.find((n) => n.status === "available");
  const treePercent = nodes?.length ? Math.round((masteredCount / nodes.length) * 100) : 0;

  return (
    <div className="min-h-screen w-full flex flex-col relative z-10 text-neutral-200">
      <header className="relative w-full p-8 flex justify-between items-start">
        {/* Player Profile Section */}
        <div className="flex flex-col gap-2 items-start">
          {/* Top Row: PFP + Level/XP */}
          <div className="flex items-center gap-6">
            <button
              type="button"
              aria-label="Open profile"
              title="Open profile"
              onClick={() => navigate("/profile")}
              className="relative group w-24 h-24 shrink-0 cursor-pointer"
            >
              <div className="drafting-box absolute inset-0 transition-colors group-hover:bg-blue-800/40"></div>
              <div className="absolute inset-0 flex items-center justify-center font-heading text-xl text-neutral-400 group-hover:text-white transition-colors z-10">
                pfp
              </div>
            </button>

            {/* Level & XP Bar */}
            <div className="flex items-center gap-3 w-full">
              <div className="bg-neutral-800 border border-neutral-600 px-3 py-1 font-heading text-sm tracking-widest uppercase">
                Lv. {me ? me.level : "-"}
              </div>
              <div
                title={me ? `${me.xp} / ${me.xpToNextLevel} XP to level ${me.level + 1}` : undefined}
                className="relative h-4 w-48 bg-neutral-800 border border-neutral-700 overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]">
                <div
                  className="absolute top-0 left-0 h-full bg-green-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]"
                  style={{ width: `${xpPercent}%` }}
                ></div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Nameplate */}
          <div className="relative w-64 h-16 flex items-center mt-2">
            <img
              src="/name-plate.png"
              alt="Nameplate background"
              className="absolute inset-0 w-full h-full object-cover name-plate-blend opacity-80"
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
            <span className="relative z-10 pl-6 font-heading text-2xl text-white drop-shadow-md tracking-wider">
              {displayNameOf(session) ?? me?.displayName ?? "..."}
            </span>
          </div>
        </div>

        {/* Center Title */}
        <div className="absolute left-1/2 -translate-x-1/2 top-10">
          <h2 className="font-heading text-3xl md:text-4xl text-blue-700 tracking-wide drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] text-center">
            Welcome back, Sovereign
          </h2>
        </div>

        <NavMenu />
      </header>

      <main className="relative flex-1 w-full px-12 py-8 flex justify-between gap-12 h-full">
        {/* Left Column: Skill Tree Progress */}
        <section className="w-full max-w-sm relative group h-[60vh] flex flex-col items-center justify-center gap-8 p-8 text-center">
          <div className="drafting-box absolute inset-0 transition-colors group-hover:bg-neutral-800/80"></div>
          {nodes ? (
            <>
              <div className="relative z-10 flex flex-col items-center gap-3 w-full max-w-48">
                <span className="font-heading text-5xl text-white">
                  {masteredCount}
                  <span className="text-3xl text-neutral-500"> / {nodes.length}</span>
                </span>
                <span className="font-heading text-sm text-neutral-400 tracking-widest uppercase">
                  Skills Mastered
                </span>
                <div className="relative h-2 w-full bg-neutral-800 border border-neutral-700 overflow-hidden shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]">
                  <div
                    className="absolute top-0 left-0 h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"
                    style={{ width: `${treePercent}%` }}
                  ></div>
                </div>
              </div>

              <div className="relative z-10 flex flex-col items-center gap-1">
                <span className="font-heading text-blue-400 text-sm tracking-widest uppercase">
                  {nextSkill ? "Next Skill" : "Path Complete"}
                </span>
                <span className="font-heading text-xl text-white">
                  {nextSkill ? nextSkill.name : "Every skill mastered"}
                </span>
              </div>
            </>
          ) : nodesError ? (
            <span className="relative z-10 font-cambria text-sm text-red-400">{nodesError}</span>
          ) : (
            <span className="relative z-10 font-heading text-neutral-400">Loading progress...</span>
          )}

          <button
            type="button"
            onClick={() => navigate("/skill-tree")}
            className="relative z-10 group/btn text-white transition-colors duration-200"
          >
            <div className="drafting-box absolute inset-0 bg-blue-800/40 group-hover/btn:bg-blue-700/60"></div>
            <div className="relative z-30 px-8 py-4 font-heading text-lg uppercase tracking-widest">
              Open Skill Tree
            </div>
          </button>
        </section>

        {/* Center Column: Daily Quests, the main activity */}
        <section className="flex-1 max-w-xl relative group h-[60vh] flex flex-col p-8">
          <div className="drafting-box absolute inset-0 transition-colors group-hover:bg-neutral-800/80"></div>
          <div className="relative z-10 text-center border-b border-neutral-600 pb-4 mb-6">
            <h3 className="font-heading text-3xl tracking-widest uppercase">Daily Quests</h3>
            <p className="font-cambria text-neutral-400 mt-2">
              Check off a quest when you finish it to earn XP. Quests reset every day.
            </p>
            {quests && (
              <span className="block font-heading text-sm text-blue-400 tracking-widest mt-2">
                {questsDone} / {quests.length} DONE TODAY
              </span>
            )}
          </div>
          <ul className="relative z-10 flex flex-col gap-4 flex-1 overflow-y-auto pr-1">
            {questsLoading ? (
              <li className="font-heading text-neutral-400">Loading quests...</li>
            ) : (
              quests?.map((quest) => {
                const expanded = expandedQuestId === quest.id;
                return (
                  <li key={quest.id} className="flex flex-col">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleCompleteQuest(quest)}
                        disabled={quest.completed || completingId !== null}
                        aria-label={
                          quest.completed
                            ? `${quest.title}, completed`
                            : `Complete ${quest.title} for ${quest.xpReward} XP`
                        }
                        className={`flex flex-1 items-center gap-4 text-left group/item ${
                          quest.completed ? "opacity-60" : "cursor-pointer"
                        }`}
                      >
                        <div
                          className={`w-6 h-6 shrink-0 border-2 flex items-center justify-center transition-colors ${
                            quest.completed
                              ? "border-green-500 bg-green-500/20"
                              : "border-neutral-500 group-hover/item:border-blue-500"
                          }`}
                        >
                          {quest.completed && (
                            <span className="text-green-400 text-sm leading-none">✓</span>
                          )}
                        </div>
                        <span className="font-heading text-xl text-neutral-300 group-hover/item:text-white transition-colors">
                          {quest.title}
                        </span>
                        <span className="ml-auto text-green-400 font-heading text-sm">
                          {completingId === quest.id ? "Saving..." : `+${quest.xpReward} XP`}
                        </span>
                      </button>
                      {quest.description && (
                        <button
                          type="button"
                          onClick={() => setExpandedQuestId(expanded ? null : quest.id)}
                          aria-expanded={expanded}
                          aria-controls={`quest-info-${quest.id}`}
                          aria-label={`${expanded ? "Hide" : "Show"} details for ${quest.title}`}
                          title="What's this quest?"
                          className={`w-7 h-7 shrink-0 rounded-full border font-heading text-sm transition-colors ${
                            expanded
                              ? "border-blue-500 text-blue-400 bg-blue-900/40"
                              : "border-neutral-500 text-neutral-400 hover:border-blue-500 hover:text-blue-400"
                          }`}
                        >
                          ?
                        </button>
                      )}
                    </div>
                    {expanded && (
                      <p
                        id={`quest-info-${quest.id}`}
                        className="mt-2 ml-10 mr-10 font-cambria text-sm text-neutral-400 border-l-2 border-blue-500/60 pl-3"
                      >
                        {quest.description}
                      </p>
                    )}
                  </li>
                );
              })
            )}
            {questMessage && (
              <li className="font-cambria text-sm text-red-400">{questMessage}</li>
            )}
          </ul>
        </section>

        {/* Right Column: Achievements */}
        <section className="w-full max-w-sm relative group h-[60vh] flex flex-col p-8">
          <div className="drafting-box absolute inset-0 transition-colors group-hover:bg-neutral-800/80"></div>
          <h3 className="relative z-10 font-heading text-2xl mb-8 text-center tracking-widest uppercase border-b border-neutral-600 pb-4">
            Recent
            <br />
            Achievements
          </h3>
          <div className="relative z-10 flex flex-col gap-8 flex-1 overflow-y-auto">
            {meLoading ? (
              <span className="font-heading text-neutral-400">Loading achievements...</span>
            ) : !me ? (
              <span className="font-cambria text-sm text-red-400">{meError}</span>
            ) : me.recentMasteries.length === 0 ? (
              <span className="font-heading text-neutral-400">
                Master a skill to see it here.
              </span>
            ) : (
              me.recentMasteries.map((mastery) => (
                <div key={mastery.id} className="flex flex-col gap-1">
                  <span className="font-heading text-blue-400 text-sm tracking-widest">
                    MASTERED
                  </span>
                  <span className="font-heading text-xl text-white">{mastery.name}</span>
                  <span className="font-heading text-neutral-500 text-sm mt-1">
                    {daysAgoLabel(mastery.masteredAt)}
                  </span>
                </div>
              ))
            )}
          </div>
        </section>
      </main>

      {showGuide && <WelcomeGuide onClose={closeGuide} />}
    </div>
  );
}
