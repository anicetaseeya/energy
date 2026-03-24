import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const scenarios = [
  {
    id: "marta",
    name: "Marta Kovács",
    gender: "Female",
    age: 42,
    country: "Hungary",
    city: "Budapest",
    role: "Nurse",
    emoji: "👩",
    concern: "Heating and electricity during winter",
    intro: [
      "January 18 — 19:45",
      "A cold wave hits Central Europe.",
      "Gas supply suddenly drops.",
      "Electricity demand surges across the region.",
    ],
    stats: { demand: 120, supply: 100 },
    crisisTitle: "Winter Energy Crisis",
    incorrectOptions: [
      {
        label: "Activate emergency gas plants",
        outcome:
          "Gas reserves are too limited. Power shortages continue and electricity prices spike.",
      },
      {
        label: "Reduce city electricity consumption",
        outcome:
          "Demand falls slightly, but not enough. Hospitals and core infrastructure still need power.",
      },
      {
        label: "Switch to local backup generators",
        outcome:
          "Generators cannot power the whole city. Fuel shortages begin and the grid frequency collapses.",
      },
    ],
    blackout: "Budapest loses power. Thousands of homes go dark.",
    euSolutionLabel: "Import electricity from neighbouring countries",
    euOutcome:
      "European interconnections activate. Power flows across borders, supply stabilizes, and heating systems stay online.",
    lesson:
      "European electricity interconnections protect citizens during energy shocks.",
  },
  {
    id: "luca",
    name: "Luca Bianchi",
    gender: "Male",
    age: 51,
    country: "Italy",
    city: "Taranto",
    role: "Steel Factory Manager",
    emoji: "👨",
    concern: "Electricity costs and factory operations",
    intro: [
      "06:20 — Industrial Zone Alert",
      "A major power plant shuts down unexpectedly.",
      "Electricity supply drops across the region.",
      "Your factory consumes 25 MW per hour and cannot pause easily.",
    ],
    stats: { demand: 100, supply: 90 },
    crisisTitle: "Power Plant Shutdown",
    incorrectOptions: [
      {
        label: "Buy emergency electricity on the national market",
        outcome:
          "Supply is too limited. Prices surge and your electricity costs triple within hours.",
      },
      {
        label: "Reduce production to save energy",
        outcome:
          "Production drops sharply. Workers are sent home and orders cannot be fulfilled on time.",
      },
      {
        label: "Wait for national grid stabilization",
        outcome:
          "Supply remains insufficient. Grid operators begin emergency shutdowns across the industrial district.",
      },
    ],
    blackout: "The industrial zone loses power. Production stops and factories shut down.",
    euSolutionLabel: "Import electricity through EU interconnectors",
    euOutcome:
      "Electricity arrives from neighbouring countries. The factory keeps running and jobs are protected.",
    lesson:
      "Integrated European energy markets support industrial competitiveness and resilience.",
  },
  {
    id: "sofia",
    name: "Sofia Andersson",
    gender: "Female",
    age: 34,
    country: "Sweden",
    city: "Malmö",
    role: "Grid Operator",
    emoji: "👩",
    concern: "Maintaining grid stability at 50 Hz",
    intro: [
      "11:10 — Grid Control Center",
      "A powerful wind storm hits Northern Europe.",
      "Wind turbines generate massive electricity.",
      "Local demand is far below supply and transmission lines start overloading.",
    ],
    stats: { demand: 90, supply: 130 },
    crisisTitle: "Renewable Surge",
    incorrectOptions: [
      {
        label: "Shut down wind farms",
        outcome:
          "Clean energy is wasted. Renewable operators lose revenue and instability continues elsewhere on the grid.",
      },
      {
        label: "Store the surplus in batteries",
        outcome:
          "Storage capacity is too small. Only a fraction of the electricity can be absorbed.",
      },
      {
        label: "Reduce turbine output everywhere",
        outcome:
          "Congestion continues and overloaded lines trigger cascading failures in the network.",
      },
    ],
    blackout: "Parts of the grid collapse. Cities lose electricity despite abundant renewable energy.",
    euSolutionLabel: "Export electricity through European interconnectors",
    euOutcome:
      "Surplus power flows to neighbouring countries. The grid balances and renewable electricity is fully used.",
    lesson:
      "European energy integration makes the green transition more stable and efficient.",
  },
];

type Screen = "home" | "play";

export default function BlackoutGameApp() {
  const [screen, setScreen] = useState<Screen>("home");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [attemptsUsed, setAttemptsUsed] = useState<number[]>([]);
  const [showEuMode, setShowEuMode] = useState(false);
  const [solved, setSolved] = useState(false);

  const selectedScenario = useMemo(
    () => scenarios.find((scenario) => scenario.id === selectedId) ?? null,
    [selectedId]
  );

  const startScenario = (id: string) => {
    setSelectedId(id);
    setAttemptsUsed([]);
    setShowEuMode(false);
    setSolved(false);
    setScreen("play");
  };

  const goHome = () => {
    setScreen("home");
    setSelectedId(null);
    setAttemptsUsed([]);
    setShowEuMode(false);
    setSolved(false);
  };

  const handleWrongChoice = (index: number) => {
    if (attemptsUsed.includes(index) || showEuMode || solved) return;

    const updated = [...attemptsUsed, index];
    setAttemptsUsed(updated);

    if (selectedScenario && updated.length >= selectedScenario.incorrectOptions.length) {
      setShowEuMode(true);
    }
  };

  const handleEuSolution = () => {
    if (!showEuMode) return;
    setSolved(true);
  };

  const currentOutcomes = selectedScenario
    ? attemptsUsed.map((attemptIndex) => selectedScenario.incorrectOptions[attemptIndex])
    : [];

  const blackoutReached =
    selectedScenario !== null && attemptsUsed.length === selectedScenario.incorrectOptions.length;

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto flex min-h-screen w-full max-w-7xl flex-col px-4 py-6 sm:px-6 lg:px-8">
        <header className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">EU Energy Single Market</p>
            <h1 className="text-2xl font-semibold sm:text-3xl">Would Europe Keep the Lights On?</h1>
          </div>
          {screen === "play" && (
            <button
              onClick={goHome}
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition hover:bg-white/10"
            >
              Back to profiles
            </button>
          )}
        </header>

        <AnimatePresence mode="wait">
          {screen === "home" ? (
            <motion.section
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="flex-1"
            >
              <div className="mb-8 rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-slate-900 to-slate-950 p-6 shadow-2xl shadow-cyan-500/10">
                <p className="max-w-3xl text-base leading-7 text-white/80 sm:text-lg">
                  Choose a character, face a crisis, and watch national-only solutions fail one by one. When the blackout hits,
                  unlock the EU Energy Single Market and see what changes.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                {scenarios.map((scenario) => (
                  <motion.button
                    key={scenario.id}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => startScenario(scenario.id)}
                    className="group rounded-3xl border border-white/10 bg-white/5 p-5 text-left shadow-lg shadow-black/20 transition hover:border-cyan-400/40 hover:bg-white/[0.07]"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <span className="text-4xl">{scenario.emoji}</span>
                      <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-wider text-cyan-200">
                        Play scenario
                      </span>
                    </div>
                    <h2 className="text-xl font-semibold">{scenario.name}</h2>
                    <p className="mt-1 text-sm text-white/60">
                      {scenario.age} • {scenario.gender} • {scenario.country}
                    </p>
                    <p className="mt-3 text-sm text-white/85">{scenario.role}</p>
                    <p className="mt-4 text-sm leading-6 text-white/70">
                      Based in {scenario.city}. Main concern: {scenario.concern}.
                    </p>
                    <div className="mt-5 rounded-2xl bg-slate-900/80 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/40">Crisis</p>
                      <p className="mt-2 text-sm text-white/90">{scenario.crisisTitle}</p>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.section>
          ) : selectedScenario ? (
            <motion.section
              key={selectedScenario.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.35 }}
              className="grid flex-1 gap-6 lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Profile</p>
                      <h2 className="mt-2 text-3xl font-semibold">{selectedScenario.name}</h2>
                      <p className="mt-2 text-white/65">
                        {selectedScenario.age} • {selectedScenario.gender} • {selectedScenario.role}
                      </p>
                      <p className="mt-1 text-white/65">
                        {selectedScenario.city}, {selectedScenario.country}
                      </p>
                    </div>
                    <div className="rounded-3xl bg-slate-900/90 px-5 py-4 text-center">
                      <div className="text-4xl">{selectedScenario.emoji}</div>
                    </div>
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-slate-900/80 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/40">Concern</p>
                      <p className="mt-2 text-sm text-white/85">{selectedScenario.concern}</p>
                    </div>
                    <div className="rounded-2xl bg-slate-900/80 p-4">
                      <p className="text-xs uppercase tracking-[0.2em] text-white/40">Crisis</p>
                      <p className="mt-2 text-sm text-white/85">{selectedScenario.crisisTitle}</p>
                    </div>
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Situation</p>
                  <div className="mt-4 space-y-2">
                    {selectedScenario.intro.map((line) => (
                      <p key={line} className="text-white/85">
                        {line}
                      </p>
                    ))}
                  </div>

                  <div className="mt-6 grid gap-4 sm:grid-cols-2">
                    <StatCard label="Demand" value={selectedScenario.stats.demand} tone="amber" />
                    <StatCard label="Supply" value={selectedScenario.stats.supply} tone="cyan" />
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">National options</p>
                      <p className="mt-2 text-sm text-white/65">
                        Try to solve the crisis using national-only responses. Each option fails for a different reason.
                      </p>
                    </div>
                    <div className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80">
                      Failed options: {attemptsUsed.length}/{selectedScenario.incorrectOptions.length}
                    </div>
                  </div>

                  <div className="mt-6 grid gap-3">
                    {selectedScenario.incorrectOptions.map((option, index) => {
                      const used = attemptsUsed.includes(index);
                      return (
                        <button
                          key={option.label}
                          onClick={() => handleWrongChoice(index)}
                          disabled={used || solved || showEuMode}
                          className={`rounded-2xl border px-4 py-4 text-left transition ${
                            used
                              ? "border-red-400/30 bg-red-500/10 text-white/70"
                              : "border-white/10 bg-slate-900/80 hover:border-white/20 hover:bg-slate-800"
                          } ${solved || showEuMode ? "cursor-not-allowed opacity-70" : ""}`}
                        >
                          <div className="flex items-center justify-between gap-4">
                            <span>{option.label}</span>
                            <span className="text-xs uppercase tracking-[0.2em] text-white/40">
                              {used ? "Failed" : "Try"}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">Grid status</p>
                  <div className="mt-4 rounded-3xl bg-slate-950 p-5">
                    <div className="mb-4 flex items-center justify-between text-sm text-white/65">
                      <span>City lights</span>
                      <span>{solved ? "Restored" : blackoutReached ? "Blackout" : attemptsUsed.length > 0 ? "Failing" : "Stable for now"}</span>
                    </div>
                    <CityLights attempts={attemptsUsed.length} blackout={blackoutReached && !solved} solved={solved} />
                  </div>
                </div>

                <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
                  <p className="text-sm uppercase tracking-[0.25em] text-cyan-300">What happened</p>
                  <div className="mt-4 space-y-3">
                    {currentOutcomes.length === 0 && !showEuMode && !solved && (
                      <p className="rounded-2xl bg-slate-900/80 p-4 text-white/65">
                        No decision taken yet. Start testing the national options.
                      </p>
                    )}

                    {currentOutcomes.map((item, i) => (
                      <motion.div
                        key={`${item.label}-${i}`}
                        initial={{ opacity: 0, x: 12 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="rounded-2xl border border-red-400/20 bg-red-500/10 p-4"
                      >
                        <p className="text-sm font-medium text-red-200">{item.label}</p>
                        <p className="mt-2 text-sm leading-6 text-white/80">{item.outcome}</p>
                      </motion.div>
                    ))}

                    {blackoutReached && !solved && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="rounded-2xl border border-amber-300/30 bg-black p-5 shadow-2xl shadow-amber-300/10"
                      >
                        <p className="text-xs uppercase tracking-[0.3em] text-amber-300">Blackout</p>
                        <p className="mt-3 text-lg font-semibold text-white">{selectedScenario.blackout}</p>
                        <p className="mt-3 text-sm leading-6 text-white/70">
                          National-only responses have run out. The system failed under pressure.
                        </p>
                      </motion.div>
                    )}
                  </div>
                </div>

                <AnimatePresence>
                  {showEuMode && !solved && (
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 18 }}
                      className="rounded-3xl border border-cyan-400/30 bg-cyan-400/10 p-6 shadow-lg shadow-cyan-500/10"
                    >
                      <p className="text-sm uppercase tracking-[0.25em] text-cyan-200">EU Energy Single Market unlocked</p>
                      <h3 className="mt-2 text-xl font-semibold">Try the European solution</h3>
                      <p className="mt-3 text-sm leading-6 text-white/80">
                        After the blackout, cross-border energy coordination becomes available.
                      </p>
                      <button
                        onClick={handleEuSolution}
                        className="mt-5 w-full rounded-2xl bg-cyan-300 px-4 py-4 font-medium text-slate-950 transition hover:opacity-90"
                      >
                        {selectedScenario.euSolutionLabel}
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {solved && (
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 18 }}
                      className="rounded-3xl border border-emerald-400/30 bg-emerald-500/10 p-6 shadow-lg shadow-emerald-500/10"
                    >
                      <p className="text-sm uppercase tracking-[0.25em] text-emerald-200">System restored</p>
                      <h3 className="mt-3 text-xl font-semibold">Europe keeps the lights on</h3>
                      <p className="mt-3 text-sm leading-6 text-white/85">{selectedScenario.euOutcome}</p>
                      <div className="mt-5 rounded-2xl bg-slate-950/70 p-4">
                        <p className="text-xs uppercase tracking-[0.2em] text-white/45">Policy takeaway</p>
                        <p className="mt-2 text-sm leading-6 text-white/85">{selectedScenario.lesson}</p>
                      </div>
                      <div className="mt-5 flex gap-3">
                        <button
                          onClick={() => startScenario(selectedScenario.id)}
                          className="rounded-2xl border border-white/15 px-4 py-3 text-sm transition hover:bg-white/10"
                        >
                          Replay scenario
                        </button>
                        <button
                          onClick={goHome}
                          className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-slate-950 transition hover:opacity-90"
                        >
                          Choose another profile
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.section>
          ) : null}
        </AnimatePresence>
      </div>
    </main>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone: "amber" | "cyan";
}) {
  const styles =
    tone === "amber"
      ? "border-amber-300/20 bg-amber-500/10 text-amber-200"
      : "border-cyan-300/20 bg-cyan-500/10 text-cyan-200";

  return (
    <div className={`rounded-2xl border p-4 ${styles}`}>
      <p className="text-xs uppercase tracking-[0.2em] opacity-80">{label}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}

function CityLights({
  attempts,
  blackout,
  solved,
}: {
  attempts: number;
  blackout: boolean;
  solved: boolean;
}) {
  const lights = [0, 1, 2, 3, 4, 5];

  return (
    <div className="flex flex-wrap gap-4">
      {lights.map((light) => {
        const isOff = blackout ? true : solved ? false : light < attempts;
        return (
          <motion.div
            key={light}
            animate={{
              opacity: isOff ? 0.2 : 1,
              scale: isOff ? 0.92 : 1,
            }}
            transition={{ duration: 0.35 }}
            className={`h-12 w-12 rounded-full border ${
              isOff
                ? "border-white/10 bg-slate-800 shadow-none"
                : solved
                ? "border-emerald-300/40 bg-emerald-200 shadow-[0_0_24px_rgba(110,231,183,0.65)]"
                : "border-amber-300/40 bg-amber-200 shadow-[0_0_24px_rgba(253,230,138,0.75)]"
            }`}
          />
        );
      })}
    </div>
  );
}
