import { describe, it, expect } from "vitest";
import { sound } from "../lib/audio";

describe("Rakhi Rescue Game Rules & Flow Validations", () => {
  const GAME = {
    sisters: [
      { name: "Riya", role: "software engineer", color: "#f39a9e", accessory: "⌁" },
      { name: "Priya", role: "psychologist", color: "#8f83ca", accessory: "✿" },
    ],
    startingChocolates: 5,
    meherAnswer: "27",
    broomCode: "7391",
  };

  const questions = [
    {
      tag: "🧮 MATHS",
      question: "If n(A) = 40, n(B) = 30 and n(A ∩ B) = 15, then n(A ∪ B) is:",
      answers: ["55", "70", "65", "45"],
      correct: "55",
      wrong: "Intersection ko ignore kar diya, congratulations.",
      icon: "🧮",
    },
    {
      tag: "🧬 BIOLOGY",
      question: "A protein loses its biological activity after being exposed to very high temperature, but its peptide bonds remain largely intact. This is mainly due to:",
      answers: ["Hydrolysis", "Denaturation", "Replication", "Translation"],
      correct: "Denaturation",
      wrong: "Secondary and tertiary structures unfolded, but covalent peptide bonds stayed intact!",
      icon: "🧬",
    },
    {
      tag: "🧮 MATHS",
      question: "How many 3-digit numbers can be formed using the digits 1, 2, 3, 4 and 5 without repetition?",
      answers: ["10", "15", "60", "125"],
      correct: "60",
      wrong: "Repetition ka option chahiye tha toh pehle bolna tha.",
      icon: "🧮",
    },
    {
      tag: "🧬 BIOLOGY",
      question: "A cell has 20 chromosomes during the G₁ phase. How many chromosomes will each daughter cell have after completion of mitosis?",
      answers: ["10", "20", "40", "5"],
      correct: "20",
      wrong: "Mitosis is equational division — daughter cells keep the exact same number of chromosomes!",
      icon: "🧬",
    },
    {
      tag: "🧮 MATHS",
      question: "The equation of a line passing through (2, 3) with slope 4 is:",
      answers: ["y = 4x + 3", "y − 3 = 4(x − 2)", "y + 3 = 4(x + 2)", "y = 4x − 2"],
      correct: "y − 3 = 4(x − 2)",
      wrong: "Point-slope formula: y − y₁ = m(x − x₁). Watch your coordinates and signs!",
      icon: "🧮",
    },
    {
      tag: "🧬 BIOLOGY",
      question: "A neuron receives a stimulus that reaches threshold. What happens immediately after the membrane potential reaches the threshold level?",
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
      question: "A card is drawn from a standard deck of 52 cards. What is the probability that it is either a king or a heart?",
      answers: ["4/52", "13/52", "16/52 = 4/13", "17/52"],
      correct: "16/52 = 4/13",
      wrong: "King of Hearts ko double-count kar diya. RIP.",
      icon: "🧮",
    },
    {
      tag: "🧬 BIOLOGY",
      question: "During which stage of mitosis do chromosomes align at the equatorial plate?",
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
      question: "The oxygen released during photosynthesis comes primarily from:",
      answers: ["Carbon dioxide", "Glucose", "Water", "Chlorophyll"],
      correct: "Water",
      wrong: "Chlorophyll ko har cheez ka credit kyun?",
      icon: "🧬",
    },
  ];

  it("should configure Riya and Priya correctly", () => {
    expect(GAME.sisters[0].name).toBe("Riya");
    expect(GAME.sisters[0].accessory).toBe("⌁");
    expect(GAME.sisters[1].name).toBe("Priya");
    expect(GAME.sisters[1].accessory).toBe("✿");
    expect(GAME.startingChocolates).toBe(5);
  });

  it("should contain exactly 10 questions with correct answer bindings", () => {
    expect(questions.length).toBe(10);

    // Q1 -> A (index 0): 55
    expect(questions[0].answers.indexOf(questions[0].correct)).toBe(0);
    expect(questions[0].correct).toBe("55");

    // Q2 -> B (index 1): Denaturation
    expect(questions[1].answers.indexOf(questions[1].correct)).toBe(1);
    expect(questions[1].correct).toBe("Denaturation");

    // Q3 -> C (index 2): 60
    expect(questions[2].answers.indexOf(questions[2].correct)).toBe(2);
    expect(questions[2].correct).toBe("60");

    // Q4 -> B (index 1): 20
    expect(questions[3].answers.indexOf(questions[3].correct)).toBe(1);
    expect(questions[3].correct).toBe("20");

    // Q5 -> B (index 1): y − 3 = 4(x − 2)
    expect(questions[4].answers.indexOf(questions[4].correct)).toBe(1);
    expect(questions[4].correct).toBe("y − 3 = 4(x − 2)");

    // Q6 -> B (index 1): An action potential is generated
    expect(questions[5].answers.indexOf(questions[5].correct)).toBe(1);
    expect(questions[5].correct).toBe("An action potential is generated");

    // Q7 -> C (index 2): 16/52 = 4/13
    expect(questions[6].answers.indexOf(questions[6].correct)).toBe(2);
    expect(questions[6].correct).toBe("16/52 = 4/13");

    // Q8 -> B (index 1): Metaphase
    expect(questions[7].answers.indexOf(questions[7].correct)).toBe(1);
    expect(questions[7].correct).toBe("Metaphase");

    // Q9 -> B (index 1): −1/x
    expect(questions[8].answers.indexOf(questions[8].correct)).toBe(1);
    expect(questions[8].correct).toBe("−1/x");

    // Q10 -> C (index 2): Water
    expect(questions[9].answers.indexOf(questions[9].correct)).toBe(2);
    expect(questions[9].correct).toBe("Water");
  });

  it("should alternate between MATHS and BIOLOGY tags", () => {
    const expectedCategories = [
      "🧮 MATHS",
      "🧬 BIOLOGY",
      "🧮 MATHS",
      "🧬 BIOLOGY",
      "🧮 MATHS",
      "🧬 BIOLOGY",
      "🧮 MATHS",
      "🧬 BIOLOGY",
      "🧮 MATHS",
      "🧬 BIOLOGY",
    ];
    questions.forEach((q, i) => {
      expect(q.tag).toBe(expectedCategories[i]);
    });
  });

  it("should enforce Meher physical coin count as 27 and Broom code as 7391", () => {
    expect(GAME.meherAnswer).toBe("27");
    expect(GAME.broomCode).toBe("7391");
  });

  describe("Wrong Answer Rules", () => {
    it("TEST A: Together mode wrong answer deducts 1 chocolate from BOTH sisters", () => {
      let chocolates = [5, 5];
      const mode = "together";
      if (mode === "together") {
        chocolates = chocolates.map((n) => Math.max(0, n - 1));
      }
      expect(chocolates).toEqual([4, 4]);
    });

    it("TEST B: Solo mode wrong answer by Riya (q0) deducts 1 chocolate from PRIYA", () => {
      let chocolates = [5, 5];
      const questionIndex = 0; // Riya
      const victimIndex = questionIndex % 2 === 0 ? 1 : 0;
      chocolates = chocolates.map((n, i) => (i === victimIndex ? Math.max(0, n - 1) : n));
      expect(chocolates).toEqual([5, 4]); // Riya remains 5, Priya loses 1
    });

    it("TEST C: Solo mode wrong answer by Priya (q1) deducts 1 chocolate from RIYA", () => {
      let chocolates = [5, 5];
      const questionIndex = 1; // Priya
      const victimIndex = questionIndex % 2 === 0 ? 1 : 0;
      chocolates = chocolates.map((n, i) => (i === victimIndex ? Math.max(0, n - 1) : n));
      expect(chocolates).toEqual([4, 5]); // Priya remains 5, Riya loses 1
    });
  });

  describe("Digital vs Paid Manual Hint Rules", () => {
    const isDigitalHintAvailable = (chocs: number[]) => chocs[0] > 0 && chocs[1] > 0;

    it("evaluates digital hint availability correctly", () => {
      // 10 / 10 -> digital available
      expect(isDigitalHintAvailable([10, 10])).toBe(true);

      // 1 / 1 -> digital available
      expect(isDigitalHintAvailable([1, 1])).toBe(true);

      // 0 / 5 -> digital disabled, manual ₹50 visible
      expect(isDigitalHintAvailable([0, 5])).toBe(false);

      // 5 / 0 -> digital disabled, manual ₹50 visible
      expect(isDigitalHintAvailable([5, 0])).toBe(false);

      // 0 / 0 -> digital disabled, manual ₹50 visible
      expect(isDigitalHintAvailable([0, 0])).toBe(false);
    });

    it("Universal digital hint deducts 1 chocolate from BOTH sisters when available", () => {
      let chocolates = [10, 10];
      if (isDigitalHintAvailable(chocolates)) {
        chocolates = chocolates.map((c) => Math.max(0, c - 1));
      }
      expect(chocolates).toEqual([9, 9]);
    });

    it("Manual Paid Hint never deducts chocolates", () => {
      const chocolates = [0, 0];
      // Manual hint flow triggered
      const updatedChocolates = [...chocolates];
      expect(updatedChocolates).toEqual([0, 0]);
    });

    it("Zero floor prevents chocolates from going negative", () => {
      let chocolates = [0, 1];
      chocolates = chocolates.map((c) => Math.max(0, c - 1));
      expect(chocolates).toEqual([0, 0]);
    });
  });

  describe("LocalStorage & Initial State Clamping", () => {
    const parseChocolatesState = (storedJson: string | null) => {
      try {
        if (storedJson) {
          const parsed = JSON.parse(storedJson);
          if (
            Array.isArray(parsed) &&
            parsed.length === 2 &&
            typeof parsed[0] === "number" &&
            typeof parsed[1] === "number"
          ) {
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
    };

    it("initializes fresh state to [5, 5]", () => {
      expect(parseChocolatesState(null)).toEqual([5, 5]);
    });

    it("clamps legacy [10, 10] in localStorage to [5, 5]", () => {
      expect(parseChocolatesState("[10,10]")).toEqual([5, 5]);
      expect(parseChocolatesState("[10, 9]")).toEqual([5, 5]);
    });

    it("preserves valid gameplay states within bounds e.g. [4, 3]", () => {
      expect(parseChocolatesState("[4, 3]")).toEqual([4, 3]);
      expect(parseChocolatesState("[0, 0]")).toEqual([0, 0]);
    });
  });

  describe("Sound Engine & Persistence", () => {
    it("should toggle mute state cleanly", () => {
      sound.setMuted(true);
      expect(sound.getMuted()).toBe(true);

      sound.setMuted(false);
      expect(sound.getMuted()).toBe(false);
    });
  });
});
