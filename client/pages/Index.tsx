import { useEffect, useState } from "react";
import {
  Volume2,
  VolumeX,
  ArrowRight,
  Lightbulb,
  RotateCcw,
  Trophy,
  ShieldCheck,
  Laptop,
} from "lucide-react";
import { sound } from "@/lib/audio";

type Mode = "together" | "solo";

type Scene =
  | "boot"
  | "landing"
  | "intro"
  | "mode"
  | "quiz"
  | "meher"
  | "physical"
  | "boss"
  | "complete";

const GAME = {
  sisters: [
    {
      name: "Riya",
      role: "software engineer",
      color: "#f39a9e",
      accessory: "⌁",
    },
    {
      name: "Priya",
      role: "psychologist",
      color: "#8f83ca",
      accessory: "✿",
    },
  ],

  startingChocolates: 5,

  // Physical Meher answer.
  // They must go to the mandir, count the coins,
  // and enter this number.
  meherAnswer: "27",

  // Physical broom clue.
  broomCode: "7391",

  physicalMissions: [
    "behind the blue cushion",
    "inside the book basket",
  ],
};

const questions = [
  {
    tag: "🧮 MATHS",
    question:
      "If n(A) = 40, n(B) = 30 and n(A ∩ B) = 15, then n(A ∪ B) is:",
    answers: ["55", "70", "65", "45"],
    correct: "55",
    wrong: "Intersection ko ignore kar diya, congratulations.",
    icon: "🧮",
  },
  {
    tag: "🧬 BIOLOGY",
    question:
      "A protein loses its biological activity after being exposed to very high temperature, but its peptide bonds remain largely intact. This is mainly due to:",
    answers: [
      "Hydrolysis",
      "Denaturation",
      "Replication",
      "Translation",
    ],
    correct: "Denaturation",
    wrong: "Secondary and tertiary structures unfolded, but covalent peptide bonds stayed intact!",
    icon: "🧬",
  },
  {
    tag: "🧮 MATHS",
    question:
      "How many 3-digit numbers can be formed using the digits 1, 2, 3, 4 and 5 without repetition?",
    answers: ["10", "15", "60", "125"],
    correct: "60",
    wrong: "Repetition ka option chahiye tha toh pehle bolna tha.",
    icon: "🧮",
  },
  {
    tag: "🧬 BIOLOGY",
    question:
      "A cell has 20 chromosomes during the G₁ phase. How many chromosomes will each daughter cell have after completion of mitosis?",
    answers: ["10", "20", "40", "5"],
    correct: "20",
    wrong: "Mitosis is equational division — daughter cells keep the exact same number of chromosomes!",
    icon: "🧬",
  },
  {
    tag: "🧮 MATHS",
    question:
      "The equation of a line passing through (2, 3) with slope 4 is:",
    answers: [
      "y = 4x + 3",
      "y − 3 = 4(x − 2)",
      "y + 3 = 4(x + 2)",
      "y = 4x − 2",
    ],
    correct: "y − 3 = 4(x − 2)",
    wrong: "Point-slope formula: y − y₁ = m(x − x₁). Watch your coordinates and signs!",
    icon: "🧮",
  },
  {
    tag: "🧬 BIOLOGY",
    question:
      "A neuron receives a stimulus that reaches threshold. What happens immediately after the membrane potential reaches the threshold level?",
    answers: [
      "The neuron permanently stops responding",
      "An action potential is generated",
      "DNA replication begins",
      "The neuron loses all ions",
    ],
    correct: "An action potential is generated",
    wrong: "All-or-none principle: once the threshold is crossed, an action potential fires immediately!",
    icon: "🧬",
  },
  {
    tag: "🧮 MATHS",
    question:
      "A card is drawn from a standard deck of 52 cards. What is the probability that it is either a king or a heart?",
    answers: ["4/52", "13/52", "16/52 = 4/13", "17/52"],
    correct: "16/52 = 4/13",
    wrong: "King of Hearts ko double-count kar diya. RIP.",
    icon: "🧮",
  },
  {
    tag: "🧬 BIOLOGY",
    question:
      "During which stage of mitosis do chromosomes align at the equatorial plate?",
    answers: ["Prophase", "Metaphase", "Anaphase", "Telophase"],
    correct: "Metaphase",
    wrong: "M for Metaphase, M for Middle (equatorial plate)!",
    icon: "🧬",
  },
  {
    tag: "🧮 MATHS",
    question: "If f(x) = (x − 1)/(x + 1), then f(f(x)) is:",
    answers: ["x", "−1/x", "1/x", "x + 1"],
    correct: "−1/x",
    wrong: "f(f(x)) = ((x-1)/(x+1) - 1) / ((x-1)/(x+1) + 1) = -2/(2x) = -1/x. Algebra caught you!",
    icon: "🧮",
  },
  {
    tag: "🧬 BIOLOGY",
    question:
      "The oxygen released during photosynthesis comes primarily from:",
    answers: ["Carbon dioxide", "Glucose", "Water", "Chlorophyll"],
    correct: "Water",
    wrong: "Chlorophyll ko har cheez ka credit kyun?",
    icon: "🧬",
  },
];

const runawayMessages = [
  "Nice try. 😭",
  "You really thought I'd let you click that? 🏃‍♂️",
  "Bro is STILL trying. 💀",
  "COUNTLESS is unavailable for counting.",
  "Maybe stop chasing the button. 😂",
  "Escape velocity achieved! 🚀",
  "404: Blessing click not allowed.",
];

function Avatar({
  sister,
  celebrating = false,
}: {
  sister: (typeof GAME.sisters)[number];
  celebrating?: boolean;
}) {
  return (
    <div className={`avatar-wrap ${celebrating ? "celebrate" : ""}`}>
      <div
        className="avatar"
        style={{ background: sister.color }}
      >
        <span className="avatar-face">◕‿◕</span>
        <span className="accessory">{sister.accessory}</span>
      </div>

      <span className="avatar-name">{sister.name}</span>
    </div>
  );
}

function ChocolateCounter({
  sister,
  count,
  falling,
}: {
  sister: (typeof GAME.sisters)[number];
  count: number;
  falling: boolean;
}) {
  return (
    <div
      className={`choc-counter ${falling ? "counter-shake" : ""}`}
      title={`${sister.name}: ${count} chocolates remaining`}
    >
      <div
        className="mini-avatar"
        style={{ background: sister.color }}
        aria-hidden="true"
      >
        {sister.accessory}
      </div>

      <div className="choc-info">
        <span className="choc-name">{sister.name}</span>

        <div className="choc-row">
          {Array.from({
            length: Math.max(0, Math.min(count, GAME.startingChocolates)),
          }).map((_, i) => (
            <span className="choc" key={i}>
              ▰
            </span>
          ))}
        </div>

        {falling && (
          <span className="choc falling" aria-hidden="true">
            ▰
          </span>
        )}
      </div>

      <strong className="choc-count">{count}</strong>
    </div>
  );
}

function Header({
  chocolates,
  falling,
  muted,
  onMute,
  stage,
  onReset,
}: {
  chocolates: number[];
  falling: number | null;
  muted: boolean;
  onMute: () => void;
  stage: number;
  onReset: () => void;
}) {
  return (
    <header className="game-header">
      <button
        type="button"
        className="brand"
        onDoubleClick={onReset}
        title="Double click to reset mission"
      >
        <span className="brand-mark">♡</span>
        <span>
          OPERATION: <b>RAKHI RESCUE</b>
        </span>
      </button>

      <div className="stage-meter" aria-label={`Mission progress: stage ${Math.min(stage, 15)} of 15`}>
        <span className="stage-meter-label">MISSION PROGRESS</span>

        <div className="meter">
          <i
            style={{
              width: `${Math.min(100, (stage / 15) * 100)}%`,
            }}
          />
        </div>

        <small>STAGE {Math.min(stage, 15)} / 15</small>
      </div>

      <div className="header-right">
        <ChocolateCounter
          sister={GAME.sisters[0]}
          count={chocolates[0]}
          falling={falling === 0 || falling === -1}
        />

        <ChocolateCounter
          sister={GAME.sisters[1]}
          count={chocolates[1]}
          falling={falling === 1 || falling === -1}
        />

        <button
          type="button"
          className="icon-btn"
          aria-label={muted ? "Unmute audio" : "Mute audio"}
          onClick={onMute}
          title={muted ? "Unmute sound" : "Mute sound"}
        >
          {muted ? <VolumeX size={17} /> : <Volume2 size={17} />}
        </button>
      </div>
    </header>
  );
}

function Deco() {
  return (
    <>
      <div className="orb orb-one" aria-hidden="true" />
      <div className="orb orb-two" aria-hidden="true" />

      <span className="floaty f1" aria-hidden="true">✦</span>
      <span className="floaty f2" aria-hidden="true">♡</span>
      <span className="floaty f3" aria-hidden="true">✧</span>
      <span className="floaty f4" aria-hidden="true">🍫</span>
      <span className="floaty f5" aria-hidden="true">✿</span>
    </>
  );
}

/**
 * Reusable Section Rules / Penalty Modal Component
 */
function RulesModal({
  isOpen,
  onClose,
  title,
  icon,
  subtitle,
  wrongRule,
  hintRule,
  humorText,
  buttonText = "I'M READY 🚀",
}: {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  icon: string;
  subtitle: string;
  wrongRule: string;
  hintRule: string;
  humorText: string;
  buttonText?: string;
}) {
  if (!isOpen) return null;

  return (
    <div
      className="rules-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="rules-modal-title"
    >
      <div className="rules-modal-card">
        <span className="rules-icon" aria-hidden="true">{icon}</span>
        <h3 id="rules-modal-title">{title}</h3>
        <p className="rules-subtitle">{subtitle}</p>

        <div className="rules-list">
          <div className="rule-row">
            <span className="rule-label">WRONG ANSWER / ENTRY</span>
            <span className="rule-badge">{wrongRule}</span>
          </div>

          <div className="rule-row">
            <span className="rule-label">NEED A HINT?</span>
            <span className="rule-badge hint-badge">{hintRule}</span>
          </div>
        </div>

        <p className="rules-humor">"{humorText}"</p>

        <button
          type="button"
          className="primary-btn"
          onClick={onClose}
          autoFocus
        >
          {buttonText}
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}

export default function Index() {
  const [scene, setScene] = useState<Scene>("boot");
  const [bootStep, setBootStep] = useState(0);

  const [mode, setMode] = useState<Mode | null>(() => {
    return (localStorage.getItem("rakhi-mode") as Mode) || null;
  });

  const [chocolates, setChocolates] = useState<number[]>(() => {
    try {
      const stored = localStorage.getItem("rakhi-chocolates");
      if (stored) {
        const parsed = JSON.parse(stored);
        if (
          Array.isArray(parsed) &&
          parsed.length === 2 &&
          typeof parsed[0] === "number" &&
          typeof parsed[1] === "number"
        ) {
          // If stored state is from an older session with 10 (or exceeds startingChocolates), clamp to startingChocolates
          return [
            Math.max(0, Math.min(parsed[0], GAME.startingChocolates)),
            Math.max(0, Math.min(parsed[1], GAME.startingChocolates)),
          ];
        }
      }
      return [GAME.startingChocolates, GAME.startingChocolates];
    } catch {
      return [GAME.startingChocolates, GAME.startingChocolates];
    }
  });

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answered, setAnswered] = useState<string | null>(null);
  const [feedback, setFeedback] = useState("");
  const [falling, setFalling] = useState<number | null>(null);

  // Physical Meher coin count answer
  const [meher, setMeher] = useState("");

  // Physical broom secret code
  const [physicalCode, setPhysicalCode] = useState("");
  const [physicalType, setPhysicalType] = useState<"meher" | "broom">("meher");

  const [muted, setMuted] = useState<boolean>(() => {
    try {
      return localStorage.getItem("rakhi-muted") === "true";
    } catch {
      return false;
    }
  });
  const [achievement, setAchievement] = useState("");
  const [meherAttempts, setMeherAttempts] = useState(0);
  const [chessStarted, setChessStarted] = useState(false);

  // Runaway button state
  const [runawayPos, setRunawayPos] = useState({ x: 0, y: 0 });
  const [runawayCount, setRunawayCount] = useState(0);

  // Reusable Section Rules Modal State
  const [rulesModal, setRulesModal] = useState<{
    section: "quiz" | "meher" | "broom" | null;
    isOpen: boolean;
  }>({ section: null, isOpen: false });

  const [seenRules, setSeenRules] = useState<Record<string, boolean>>({});

  // Paid Manual Hint Modal State
  const [manualHintModal, setManualHintModal] = useState<"request" | "unlocked" | null>(null);

  // Condition for digital hint availability: BOTH sisters must have > 0 chocolates
  const canUseDigitalHint = chocolates[0] > 0 && chocolates[1] > 0;

  useEffect(() => {
    localStorage.setItem(
      "rakhi-chocolates",
      JSON.stringify(chocolates)
    );
  }, [chocolates]);

  useEffect(() => {
    const t = setInterval(() => {
      setBootStep((s) => (s < 4 ? s + 1 : s));
    }, 550);

    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    if (scene === "boot" && bootStep >= 4) {
      const t = setTimeout(() => {
        setScene("landing");
      }, 500);

      return () => clearTimeout(t);
    }
  }, [bootStep, scene]);

  const reset = () => {
    localStorage.clear();
    setScene("boot");
    setBootStep(0);
    setMode(null);
    setChocolates([GAME.startingChocolates, GAME.startingChocolates]);
    setQuestionIndex(0);
    setAnswered(null);
    setFeedback("");
    setMeher("");
    setPhysicalCode("");
    setPhysicalType("meher");
    setChessStarted(false);
    setAchievement("");
    setMeherAttempts(0);
    setRunawayPos({ x: 0, y: 0 });
    setRunawayCount(0);
    setRulesModal({ section: null, isOpen: false });
    setSeenRules({});
    setManualHintModal(null);
  };

  const startMode = (selected: Mode) => {
    setMode(selected);
    localStorage.setItem("rakhi-mode", selected);
    setScene("quiz");
    // Show Quiz Section rules modal once
    setRulesModal({ section: "quiz", isOpen: true });
  };

  const closeRulesModal = () => {
    if (rulesModal.section) {
      setSeenRules((prev) => ({ ...prev, [rulesModal.section!]: true }));
    }
    setRulesModal({ section: null, isOpen: false });
  };

  /**
   * Universal Hint Penalty:
   * Rule: EVERY SINGLE HINT USED = BOTH SISTERS LOSE 1 CHOCOLATE
   * Only runnable if canUseDigitalHint is true.
   */
  const useHintPenalty = (hintText: string) => {
    if (!canUseDigitalHint) return;

    setChocolates((current) =>
      current.map((count) => Math.max(0, count - 1))
    );

    // Animate BOTH chocolate counters simultaneously (-1)
    setFalling(-1);
    setTimeout(() => {
      setFalling(null);
    }, 850);

    sound.playHint();
    sound.playChocolateLoss();
    setFeedback(hintText);
  };

  const answer = (value: string) => {
    if (answered) return;

    const q = questions[questionIndex];
    const correct = value === q.correct;

    setAnswered(value);
    setFeedback(
      correct
        ? "OKAY EINSTEIN. ✨ That was suspiciously correct."
        : q.wrong
    );

    if (correct) {
      sound.playCorrect();
    } else {
      sound.playWrong();
      sound.playChocolateLoss();

      if (mode === "together") {
        // TOGETHER MODE: Both sisters lose 1 chocolate
        setChocolates((current) =>
          current.map((n) => Math.max(0, n - 1))
        );
        setFalling(-1); // Triggers both counters
      } else {
        // SOLO MODE: If active sister fails, the OTHER sister loses 1 chocolate!
        // question 0 (Riya) -> Priya loses (index 1)
        // question 1 (Priya) -> Riya loses (index 0)
        // question 2 (Riya) -> Priya loses (index 1)
        const victimIndex = questionIndex % 2 === 0 ? 1 : 0;
        setChocolates((current) =>
          current.map((n, i) => (i === victimIndex ? Math.max(0, n - 1) : n))
        );
        setFalling(victimIndex);
      }

      setTimeout(() => {
        setFalling(null);
      }, 850);
    }

    if (correct && questionIndex === questions.length - 1) {
      setAchievement("BIG BRAIN · All 10 challenges conquered!");
      sound.playAchievement();
      setTimeout(() => {
        setAchievement("");
      }, 2600);
    }
  };

  const continueQuiz = () => {
    if (questionIndex < questions.length - 1) {
      setQuestionIndex((i) => i + 1);
      setAnswered(null);
      setFeedback("");
    } else {
      // Transition to Meher riddle and trigger Meher rules modal once
      setScene("meher");
      setAnswered(null);
      setFeedback("");
      setRulesModal({ section: "meher", isOpen: true });
    }
  };

  const goToMeherPhysicalMission = () => {
    setPhysicalType("meher");
    setMeher("");
    setPhysicalCode("");
    setFeedback("");
    setScene("physical");
  };

  /*
   * Verify Physical Meher answer ("27")
   */
  const checkMeher = () => {
    const entered = meher.trim();

    if (entered === GAME.meherAnswer) {
      setAchievement("DIVINELY BLESSED · Meher verified");
      sound.playAchievement();
      setFeedback("27 blessings verified. ✨");

      setTimeout(() => {
        setAchievement("");
        setFeedback("");

        // Advance to Broom mission & trigger Broom rules modal once
        setPhysicalType("broom");
        setPhysicalCode("");
        setMeher("");
        setRulesModal({ section: "broom", isOpen: true });
      }, 1200);

      return;
    }

    setMeherAttempts((a) => a + 1);
    sound.playWrong();
    sound.playChocolateLoss();

    // Wrong attempt penalty
    if (mode === "together") {
      setChocolates((c) => c.map((n) => Math.max(0, n - 1)));
      setFalling(-1);
    } else {
      // Solo mode: Riya was responsible for Meher, so Priya pays
      setChocolates((c) => c.map((n, i) => (i === 1 ? Math.max(0, n - 1) : n)));
      setFalling(1);
    }
    setTimeout(() => setFalling(null), 850);

    setFeedback(
      meherAttempts > 0
        ? "The blessings are hiding in plain sight. Count the coins again. 🪙"
        : "That answer doesn't feel right... Did you count the physical clue?"
    );
  };

  /*
   * Verify Broom Code ("7391")
   */
  const checkCode = () => {
    const entered = physicalCode.trim();

    if (physicalType === "broom" && entered === GAME.broomCode) {
      setAchievement("CLUE UNLOCKED · HOUSEKEEPER");
      sound.playAchievement();
      setFeedback(
        "Code accepted. The house has officially been investigated. 🧹"
      );

      setTimeout(() => {
        setAchievement("");
        setFeedback("");

        // Advance to Chess Boss
        setScene("boss");
      }, 1200);

      return;
    }

    sound.playWrong();
    sound.playChocolateLoss();

    // Wrong attempt penalty
    if (mode === "together") {
      setChocolates((c) => c.map((n) => Math.max(0, n - 1)));
      setFalling(-1);
    } else {
      // Solo mode: Priya was responsible for Broom, so Riya pays
      setChocolates((c) => c.map((n, i) => (i === 0 ? Math.max(0, n - 1) : n)));
      setFalling(0);
    }
    setTimeout(() => setFalling(null), 850);

    setFeedback("That code does not work. Check the clue again.");
  };

  /**
   * COUNTLESS button escape movement logic
   */
  const moveRunaway = () => {
    sound.playRunaway();
    setRunawayCount((c) => c + 1);

    setRunawayPos((prev) => {
      let newX = prev.x;
      let newY = prev.y;
      let attempts = 0;

      // Unpredictable large movement within safe container bounds (-150 to +150 X, -55 to +55 Y)
      while (attempts < 15) {
        const candX = Math.round(Math.random() * 300 - 150);
        const candY = Math.round(Math.random() * 110 - 55);
        if (Math.abs(candX - prev.x) >= 75 || Math.abs(candY - prev.y) >= 35) {
          newX = candX;
          newY = candY;
          break;
        }
        attempts++;
      }

      return { x: newX, y: newY };
    });
  };

  const handleRunawayClick = () => {
    moveRunaway();
    const msg = runawayMessages[runawayCount % runawayMessages.length];
    setFeedback(msg);
  };

  /*
   * BOOT SCREEN
   */
  if (scene === "boot") {
    return (
      <main className="boot-screen">
        <div className="boot-card">
          <div className="boot-logo">♡</div>

          <p className="eyebrow">SYSTEM BOOTING...</p>

          <h1>
            RAKHI<span>.EXE</span>
          </h1>

          <div className="boot-lines">
            <p className={bootStep > 0 ? "done" : ""}>
              Loading sister database...
              {bootStep > 0 && " 100%"}
            </p>

            <p className={bootStep > 1 ? "done" : ""}>
              Loading chocolates...
              {bootStep > 1 && " 100%"}
            </p>

            <p className={bootStep > 2 ? "done" : ""}>
              Loading clues...
              {bootStep > 2 && " 100%"}
            </p>

            <p className={bootStep > 3 ? "error" : ""}>
              Loading common sense...
              {bootStep > 3 && " ERROR ✕"}
            </p>
          </div>

          <div className="boot-bar">
            <i
              style={{
                width: `${bootStep * 25}%`,
              }}
            />
          </div>
        </div>
      </main>
    );
  }

  /*
   * LANDING SCENE
   */
  if (scene === "landing") {
    return (
      <>
        {/* Mobile / Phone blocker */}
        <aside className="mobile-blocker" role="alert">
          <div className="mobile-blocker-card">
            <span className="mobile-icon" aria-hidden="true">💻</span>
            <h2>WAIT WAIT WAIT...</h2>
            <span className="sub-warn">Nice try. 😭</span>
            <p>
              This mission is <b>WAY too important</b> for a tiny phone screen.
              <br />
              Please open me on a <b>LAPTOP</b>.
            </p>
            <div className="mobile-badge">
              <Laptop size={14} />
              PHONE DETECTED · BIG BRAIN DEVICE REQUIRED
            </div>
          </div>
        </aside>

        <main className="landing scene">
          <Deco />

          <div className="landing-copy">
            <div className="status-pill">
              <span /> MISSION CONTROL ONLINE
            </div>

            <div className="hero-kicker">A RAKSHA BANDHAN ADVENTURE</div>

            <h1>
              OPERATION:
              <br />
              <em>RAKHI RESCUE</em>
            </h1>

            <p className="hero-sub">THE ULTIMATE SISTER SURVIVAL CHALLENGE</p>

            <p className="hero-desc">
              Two sisters. Two gifts. One mission.
              <br />
              Questionable decision-making.
            </p>

            <button
              type="button"
              className="primary-btn"
              onClick={() => {
                sound.unlock();
                setScene("intro");
              }}
            >
              BEGIN MISSION
              <ArrowRight size={19} />
            </button>

            <p className="laptop-note">
              ⌁ Best experienced on a laptop · sound optional
            </p>
          </div>

          <div className="hero-characters">
            <div className="burst">
              MISSION
              <br />
              <b>01</b>
            </div>

            <div className="character-stage">
              <div className="sparkle s1" aria-hidden="true">✦</div>
              <div className="sparkle s2" aria-hidden="true">✧</div>
              <div className="ground-shadow" aria-hidden="true" />

              <Avatar sister={GAME.sisters[0]} celebrating />
              <Avatar sister={GAME.sisters[1]} />

              <div className="heart" aria-hidden="true">♥</div>
            </div>

            <div className="scroll-note">
              <span>
                SCROLL TO
                <br />
                DISCOVER
              </span>
              <i />
            </div>
          </div>
        </main>
      </>
    );
  }

  /*
   * MAIN GAME SHELL
   */
  return (
    <>
      {/* Mobile / Phone blocker */}
      <aside className="mobile-blocker" role="alert">
        <div className="mobile-blocker-card">
          <span className="mobile-icon" aria-hidden="true">💻</span>
          <h2>WAIT WAIT WAIT...</h2>
          <span className="sub-warn">Nice try. 😭</span>
          <p>
            This mission is <b>WAY too important</b> for a tiny phone screen.
            <br />
            Please open me on a <b>LAPTOP</b>.
          </p>
          <div className="mobile-badge">
            <Laptop size={14} />
            PHONE DETECTED · BIG BRAIN DEVICE REQUIRED
          </div>
        </div>
      </aside>

      <main
        className={`game-shell scene ${scene === "boss" ? "boss-theme" : ""
          }`}
      >
        <Deco />

        <Header
          chocolates={chocolates}
          falling={falling}
          muted={muted}
          onMute={() => {
            const next = !muted;
            setMuted(next);
            sound.setMuted(next);
          }}
          stage={
            scene === "intro" || scene === "mode"
              ? 0
              : scene === "quiz"
                ? questionIndex + 1
                : scene === "meher"
                  ? 11
                  : scene === "physical"
                    ? physicalType === "meher"
                      ? 12
                      : 13
                    : scene === "boss"
                      ? 14
                      : 15
          }
          onReset={reset}
        />

        <div className="game-content">
          {/* INTRO */}
          {scene === "intro" && (
            <section className="center-scene">
              <div className="scene-label">INCOMING TRANSMISSION · 001</div>

              <h2>
                Welcome, <em>Riya</em> & <em>Priya</em>.
              </h2>

              <p className="lead">
                You have been selected for a highly classified
                <br />
                Raksha Bandhan mission.
              </p>

              <div className="avatar-pair">
                <Avatar sister={GAME.sisters[0]} celebrating />
                <div className="versus" aria-hidden="true">＋</div>
                <Avatar sister={GAME.sisters[1]} />
              </div>

              <div className="mission-note">
                <span>YOUR OBJECTIVE</span>
                <b>SURVIVE. &nbsp; SOLVE. &nbsp; SEARCH.</b>
                <small>And eventually claim your gifts.</small>
              </div>

              <button
                type="button"
                className="outline-btn"
                onClick={() => setScene("mode")}
              >
                CONTINUE
                <ArrowRight size={17} />
              </button>
            </section>
          )}

          {/* MODE SELECTION */}
          {scene === "mode" && (
            <section className="center-scene">
              <div className="scene-label">TEAM PROTOCOL</div>

              <h2>
                Are you two actually
                <br />
                <em>capable</em> of working together?
              </h2>

              <p className="lead compact">
                Choose carefully. Your chocolate economy depends on it.
              </p>

              <div className="mode-grid">
                <button
                  type="button"
                  className="mode-card together"
                  onClick={() => startMode("together")}
                >
                  <span className="mode-icon" aria-hidden="true">👯</span>
                  <b>YES, WE'RE A TEAM</b>
                  <small>TOGETHER MODE · one brain, shared consequences</small>
                </button>

                <button
                  type="button"
                  className="mode-card solo"
                  onClick={() => startMode("solo")}
                >
                  <span className="mode-icon" aria-hidden="true">🗡️</span>
                  <b>NO, I TRUST MYSELF MORE</b>
                  <small>SOLO MODE · independent women, independent losses</small>
                </button>
              </div>
            </section>
          )}

          {/* QUIZ */}
          {scene === "quiz" && (
            <section className="challenge-layout">
              <div className="challenge-side">
                <span className="scene-label">
                  CHALLENGE {questionIndex + 1} / {questions.length}
                </span>

                <h2>
                  Prove your
                  <br />
                  <em>big brain.</em>
                </h2>

                <p>
                  Warm-up round. No pressure.
                  <br />
                  Except for the pressure.
                </p>

                <div className="side-stamp">
                  MODE: {mode?.toUpperCase()}
                  <br />
                  <span className="penalty-pill">
                    {mode === "together" ? "Wrong = -1 EACH" : "Wrong = -1 TO SISTER"} · Hint = -1 EACH
                  </span>
                </div>
              </div>

              <div
                className={`question-card ${answered &&
                  answered !== questions[questionIndex].correct
                  ? "wrong-card"
                  : ""
                  }`}
              >
                <div className="question-top">
                  <span className="tag">
                    {questions[questionIndex].tag}
                  </span>

                  <span className="question-icon" aria-hidden="true">
                    {questions[questionIndex].icon}
                  </span>
                </div>

                <h3>{questions[questionIndex].question}</h3>

                <div className="answer-grid">
                  {questions[questionIndex].answers.map((a, i) => (
                    <button
                      key={a}
                      type="button"
                      className={`answer-btn ${answered === a
                        ? a === questions[questionIndex].correct
                          ? "correct"
                          : "wrong"
                        : ""
                        }`}
                      onClick={() => answer(a)}
                    >
                      <span>{String.fromCharCode(65 + i)}</span>
                      <span className="answer-text">{a}</span>
                    </button>
                  ))}
                </div>

                {answered && (
                  <div
                    className={`feedback ${answered === questions[questionIndex].correct
                      ? "good"
                      : "bad"
                      }`}
                    role="alert"
                  >
                    <strong>
                      {answered === questions[questionIndex].correct
                        ? "🎉 CORRECT"
                        : "💀 THAT WAS CERTAINLY AN ANSWER"}
                    </strong>

                    <p>{feedback}</p>

                    <button
                      type="button"
                      className="continue-btn"
                      onClick={continueQuiz}
                    >
                      CONTINUE
                      <ArrowRight size={16} />
                    </button>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* MEHER RIDDLE */}
          {scene === "meher" && (
            <section className="center-scene meher-scene">
              <div className="scene-label">MAJOR RIDDLE · 004</div>

              <div className="mandala" aria-hidden="true">✦</div>

              <h2>
                Bhagwan ne aap par
                <br />
                <em>kitni meher</em> barsayi hai?
              </h2>

              <p className="lead compact">Let's measure your blessings.</p>

              <div className="meher-arena">
                <div className="meher-options">
                  <button
                    type="button"
                    onClick={() => {
                      sound.playWrong();
                      setFeedback("That answer doesn't feel right... 🤔");
                    }}
                  >
                    17
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      sound.playWrong();
                      setFeedback("Hmm... somehow I don't think that's it. 🤨");
                    }}
                  >
                    42
                  </button>

                  <button
                    type="button"
                    className="runaway"
                    style={{
                      transform: `translate(${runawayPos.x}px, ${runawayPos.y}px)`,
                    }}
                    onMouseEnter={moveRunaway}
                    onPointerEnter={moveRunaway}
                    onClick={handleRunawayClick}
                  >
                    COUNTLESS
                  </button>
                </div>
              </div>

              {feedback && (
                <div className="hint-reveal" role="status">
                  <span>HINT UNLOCKED 🔓</span>
                  <p>
                    Jahan meher barsi hai...
                    <br />
                    <b>wahi jaakar gino.</b>
                  </p>
                </div>
              )}

              <button
                type="button"
                className="outline-btn"
                onClick={goToMeherPhysicalMission}
              >
                GO FIND THE MEHER
                <ArrowRight size={17} />
              </button>
            </section>
          )}

          {/* PHYSICAL MISSIONS */}
          {scene === "physical" && (
            <section className="physical-layout">
              <div className="physical-art">
                <div className="art-orbit" aria-hidden="true">✦</div>

                <div className="big-icon" aria-hidden="true">
                  {physicalType === "meher" ? "⛩️" : "🧹"}
                </div>

                <div className="art-card">
                  PHYSICAL MISSION
                  <br />
                  <b>
                    {physicalType === "meher"
                      ? "COUNT THE BLESSINGS"
                      : "CLEAN. SEARCH. ENTER."}
                  </b>
                </div>
              </div>

              <div className="physical-copy">
                <div className="scene-label">
                  CLUE UNLOCKED · {physicalType === "meher" ? "005" : "006"}
                </div>

                <h2>
                  {physicalType === "meher" ? (
                    <>
                      How much <em>meher</em>
                      <br />
                      did you receive?
                    </>
                  ) : (
                    <>
                      The great
                      <br />
                      <em>housekeeping</em> challenge.
                    </>
                  )}
                </h2>

                <p>
                  {physicalType === "meher"
                    ? "You found the source of the blessings. Go there and ask for blessing"
                    : "The next clue cannot be found by staring at this screen. Somewhere in the house is a secret code. You must CLEAN."}
                </p>

                <div className="input-row">
                  <input
                    type="text"
                    value={physicalType === "meher" ? meher : physicalCode}
                    onChange={(e) => {
                      if (physicalType === "meher") {
                        setMeher(e.target.value);
                      } else {
                        setPhysicalCode(e.target.value);
                      }
                      setFeedback("");
                    }}
                    placeholder={
                      physicalType === "meher"
                        ? "enter the number"
                        : "enter the code"
                    }
                    aria-label={
                      physicalType === "meher"
                        ? "Enter the counted Meher coins"
                        : "Enter the hidden broom code"
                    }
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        if (physicalType === "meher") {
                          checkMeher();
                        } else {
                          checkCode();
                        }
                      }
                    }}
                  />

                  <button
                    type="button"
                    className="primary-btn"
                    onClick={
                      physicalType === "meher" ? checkMeher : checkCode
                    }
                  >
                    VERIFY
                    <ShieldCheck size={17} />
                  </button>
                </div>

                {feedback && (
                  <p className="inline-feedback" role="status">
                    {feedback}
                  </p>
                )}

                {/* Digital vs Paid Manual Hint */}
                {canUseDigitalHint ? (
                  <button
                    type="button"
                    className="hint-btn"
                    onClick={() => {
                      useHintPenalty(
                        physicalType === "meher"
                          ? "Think about where people pray... ⛩️"
                          : "The clue is somewhere you can make the house cleaner. 🧹"
                      );
                    }}
                  >
                    <Lightbulb size={15} />
                    NEED A HINT?
                    <span>−1 🍫 EACH</span>
                  </button>
                ) : (
                  <div className="exhausted-hint-block">
                    <button
                      type="button"
                      className="hint-btn disabled"
                      disabled
                      aria-disabled="true"
                      title="Both sisters need at least 1 chocolate to unlock a digital hint"
                    >
                      <Lightbulb size={15} />
                      HINTS EXHAUSTED
                      <span>NO CHOCOLATES LEFT</span>
                    </button>

                    <div className="manual-hint-card">
                      <div className="manual-hint-info">
                        <span className="manual-hint-badge">💰 NEED HELP THAT BADLY?</span>
                        <p>Out of chocolate? Pay ₹50 to unlock a <b>MANUAL HINT</b>.</p>
                      </div>
                      <button
                        type="button"
                        className="manual-hint-btn"
                        onClick={() => {
                          sound.playHint();
                          setManualHintModal("request");
                        }}
                      >
                        PAY ₹50 · GET A HINT
                      </button>
                    </div>
                  </div>
                )}

                {/* Meher-specific helper */}
                {physicalType === "meher" && (
                  <p className="physical-note">
                    Go fasterrrrr !!!!
                    <br />
                    The number you enter must match the number you found.
                  </p>
                )}

                {/* Broom-specific helper */}
                {physicalType === "broom" && (
                  <p className="physical-note">
                    🧹 Sweep/search the area mentioned by the clue and find the hidden code.
                  </p>
                )}
              </div>
            </section>
          )}

          {/* FINAL BOSS */}
          {scene === "boss" && (
            <section className="center-scene boss-scene">
              <div className="boss-crown" aria-hidden="true">♟</div>

              <div className="scene-label">FINAL BOSS · 008</div>

              <h2>
                Only one challenge
                <br />
                <em>remains.</em>
              </h2>

              <p className="lead">
                You have solved the riddles.
                <br />
                You have survived the chocolate economy.
                <br />
                Now face the board.
              </p>

              <div className="chess-mini" aria-hidden="true">
                {["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"].map((p, i) => (
                  <span key={i}>{p}</span>
                ))}
              </div>

              {!chessStarted ? (
                <>
                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => {
                      sound.playAchievement();
                      setChessStarted(true);
                    }}
                  >
                    BEGIN FINAL BATTLE
                    <ArrowRight size={19} />
                  </button>

                  <p className="boss-note">
                    Play the physical chess match · then return to crown the winner
                  </p>
                </>
              ) : (
                <>
                  <p className="lead compact">
                    The board has spoken. Who claimed the crown?
                  </p>

                  <div className="mode-grid">
                    <button
                      type="button"
                      className="mode-card together"
                      onClick={() => {
                        sound.playVictory();
                        setScene("complete");
                      }}
                    >
                      <span className="mode-icon" aria-hidden="true">🏆</span>
                      <b>RIYA WON</b>
                      <small>SOFTWARE ENGINEER · CHESS CHAMPION</small>
                    </button>

                    <button
                      type="button"
                      className="mode-card solo"
                      onClick={() => {
                        sound.playVictory();
                        setScene("complete");
                      }}
                    >
                      <span className="mode-icon" aria-hidden="true">🏆</span>
                      <b>PRIYA WON</b>
                      <small>PSYCHOLOGIST · CHESS CHAMPION</small>
                    </button>
                  </div>
                </>
              )}
            </section>
          )}

          {/* COMPLETE */}
          {scene === "complete" && (
            <section className="center-scene complete-scene">
              <div className="confetti" aria-hidden="true">
                ✦ ✧ ✦ ✧ ✦
              </div>

              <div className="scene-label">TRANSMISSION COMPLETE</div>

              <h2>
                MISSION
                <br />
                <em>COMPLETE</em>
              </h2>

              <div className="gift-row" aria-hidden="true">
                <span>🎁</span>
                <span>🎁</span>
              </div>

              <p className="lead">
                Two sisters. Too many chocolates.
                <br />
                One chess battle. Infinite memories.
              </p>

              <h3>
                HAPPY RAKSHA BANDHAN <span>♥</span>
              </h3>

              <button
                type="button"
                className="outline-btn"
                onClick={reset}
              >
                <RotateCcw size={16} />
                PLAY AGAIN
              </button>
            </section>
          )}
        </div>

        {/* Achievement Toast */}
        {achievement && (
          <div className="achievement" role="status" aria-live="polite">
            <Trophy size={21} />
            <div>
              <b>ACHIEVEMENT UNLOCKED!</b>
              <span>{achievement}</span>
            </div>
          </div>
        )}

        {/* Dynamic Section Rules Modal */}
        {rulesModal.section === "quiz" && (
          <RulesModal
            isOpen={rulesModal.isOpen}
            onClose={closeRulesModal}
            icon="⚠️"
            title="BEFORE WE BEGIN..."
            subtitle={
              mode === "together"
                ? "TEAM MODE · You're solving this together."
                : "SOLO MODE · You're responsible for your own answers."
            }
            wrongRule={
              mode === "together"
                ? "🍫 -1 EACH"
                : "🍫 -1 TO SISTER (Wrong answer hurts the other sister!)"
            }
            hintRule="🍫 -1 EACH (Universal rule)"
            humorText={
              mode === "together"
                ? "One mistake. Two chocolate casualties. 💀"
                : "Because apparently sisterhood means consequences. 👯‍♀️"
            }
            buttonText="I'M READY 🚀"
          />
        )}

        {rulesModal.section === "meher" && (
          <RulesModal
            isOpen={rulesModal.isOpen}
            onClose={closeRulesModal}
            icon="⛩️"
            title="MEHER CHALLENGE"
            subtitle="Time to test your divine blessings."
            wrongRule={
              mode === "together"
                ? "🍫 -1 from EACH sister"
                : "🍫 -1 to the OTHER sister"
            }
            hintRule="🍫 -1 EACH (Every hint costs BOTH of you)"
            humorText="Counting coins at the mandir requires precision. No guessing allowed!"
            buttonText="LET'S FIND OUT HOW BLESSED WE ARE ✨"
          />
        )}

        {rulesModal.section === "broom" && (
          <RulesModal
            isOpen={rulesModal.isOpen}
            onClose={closeRulesModal}
            icon="🧹"
            title="HOUSEKEEPING CHALLENGE"
            subtitle="The next clue is hidden somewhere in the house. You must clean & search."
            wrongRule={
              mode === "together"
                ? "🍫 -1 from EACH sister"
                : "🍫 -1 to the OTHER sister"
            }
            hintRule="🍫 -1 from BOTH sisters"
            humorText="Wrong secret codes hurt the chocolate vault. Search the broom area carefully!"
            buttonText="GRAB THE BROOM 🧹"
          />
        )}

        {/* Paid Emergency Manual Hint Modal Flow */}
        {manualHintModal && (
          <div
            className="rules-modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-labelledby="manual-hint-title"
          >
            <div className="rules-modal-card">
              {manualHintModal === "request" ? (
                <>
                  <span className="rules-icon" aria-hidden="true">💸</span>
                  <h3 id="manual-hint-title">EMERGENCY HINT SERVICE</h3>
                  <p className="rules-subtitle">
                    Your chocolate economy has collapsed.
                    <br />
                    Digital hints are no longer available.
                  </p>

                  <div className="rules-list">
                    <div className="rule-row">
                      <span className="rule-label">SERVICE FEE</span>
                      <span className="rule-badge">₹50 Physical Tribute</span>
                    </div>
                    <div className="rule-row">
                      <span className="rule-label">DEPARTMENT</span>
                      <span className="rule-badge hint-badge">Hint Master / Brother</span>
                    </div>
                  </div>

                  <p className="rules-humor">
                    "Pay ₹50 to your extremely qualified Hint Department. After payment, your Hint Master will personally provide one hint."
                  </p>

                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => {
                      sound.playAchievement();
                      setManualHintModal("unlocked");
                    }}
                  >
                    I HAVE PAID ₹50 💸
                  </button>
                </>
              ) : (
                <>
                  <span className="rules-icon" aria-hidden="true">🎩</span>
                  <h3 id="manual-hint-title">MANUAL HINT UNLOCKED</h3>
                  <p className="rules-subtitle">
                    Payment confirmed by the Hint Department!
                  </p>

                  <div className="hint-manual-instructions">
                    <p>
                      1. Approach the nearest <b>authorized Hint Brother</b>.
                      <br />
                      2. Show him your payment.
                      <br />
                      3. He will personally provide your hint manually.
                    </p>
                  </div>

                  <p className="rules-humor">
                    "All hints delivered with maximum sibling smugness. No refunds."
                  </p>

                  <button
                    type="button"
                    className="primary-btn"
                    onClick={() => {
                      setManualHintModal(null);
                    }}
                  >
                    GOT MY HINT 👍
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </main>
    </>
  );
}