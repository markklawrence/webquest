// =======================================================
// ⚡ JavaScript Mountains
// Lesson 1 — Variables (Spark of Logic)
// Mentor: Thunder Peak
// =======================================================

const jsLesson1 = {
  id: "js-lesson-1",
  lessonNumber: 1,
  title: "Variables",
  subtitle: "Spark of Logic",
  quest: "Spark of Logic",
  kingdom: "JavaScript Mountains",
  mentor: "Thunder Peak",
  difficulty: 3,
  xpReward: 100,
  nextLesson: "js-lesson-2",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter I",
      title: "The Thunder Peak",
      mentor: "Thunder Peak",
      image: null,
      dialogue: `Hear the rumbling thunder across the mountain peaks, mortal!

I am Thunder Peak, Lord of the JavaScript Mountains.

In the forest, you carved HTML stone. In the river, you washed it with CSS color. But until this moment, your webpages have slept—static, unchanging, lifeless.

JavaScript is lightning. It is logic, memory, decision-making, and dynamic life.

With a single spark, static text awakens into living applications. Let us begin by storing your thoughts in memory: Variables!`,
    },

    // Scene 2: Concept - What is JavaScript & Variables
    {
      type: "lesson",
      subtitle: "The Lightning Spark",
      title: "What is JavaScript & Memory?",
      text: `JavaScript is the programming language of the web. It makes webpages interactive, dynamic, and intelligent.

To compute anything, a program must remember data. A Variable is a labeled container in the computer's memory that stores a value.

In modern JavaScript (ES6+), we declare variables using two main keywords:
• const: For values that NEVER change (immutable constant). Default choice!
• let: For values that CAN change over time (reassignable variable).`,
      code: `// 1. const: Stays the same throughout your quest
const heroTitle = "Storm Caller";
const maxHealth = 100;

// 2. let: Changes as you gain experience
let currentScore = 0;
let health = 100;

// Update health when damaged
health = health - 15; // now 85!`,
      tip: "Rule of thumb: Always use `const` by default. Only switch to `let` if you know you need to reassign the value later!",
      cards: [
        {
          title: "const",
          icon: "🔒",
          description: "Locked value. Cannot be reassigned once created.",
        },
        {
          title: "let",
          icon: "🔄",
          description: "Flexible value. Can be updated and reassigned anytime.",
        },
        {
          title: "Memory Box",
          icon: "📦",
          description: "Stores numbers, text strings, booleans, and objects.",
        },
      ],
    },

    // Scene 3: Concept - Data Types
    {
      type: "lesson",
      subtitle: "Forms of Matter",
      title: "Core Data Types in JavaScript",
      text: `Values in JavaScript come in distinct types:

1. String: Text wrapped in quotes (e.g. "Thunder Peak", 'Eldoria').
2. Number: Integers and decimals (e.g. 42, 3.14, -10).
3. Boolean: True or false decisions (true, false).
4. Null & Undefined: Representing the absence of value.`,
      code: `const hero = "Thunder Lord";     // String
const level = 25;                 // Number
const isAlive = true;             // Boolean
const emptySlot = null;           // Null (intentional empty)
let nextQuest;                    // Undefined (not yet assigned)`,
      tip: "Always wrap text strings in quotation marks! Writing let hero = Thunder; without quotes will make JavaScript think Thunder is a variable name and throw an error.",
      cards: [
        {
          title: "String",
          icon: "🔤",
          description: "Text inside quotes: 'Lightning'.",
        },
        {
          title: "Number",
          icon: "🔢",
          description: "Raw digits for math: 42 or 99.5.",
        },
        {
          title: "Boolean",
          icon: "⚖️",
          description: "True or False logical states.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - JS Variables Lab
    {
      type: "activity",
      activityType: "jsVariablesLab",
      title: "Spark of Logic: Variable Transformer",
      subtitle: "Hands-on Activity",
      instructions: "Inspect and mutate JavaScript memory! Adjust the 'heroMana' slider, type your hero's name into 'const heroName', and toggle the arcane shield boolean to watch live memory states react!",
      mentor: "Thunder Peak",
      kingdomId: "javascript",
    },

    // Scene 5: Interactive Quiz - const vs let
    {
      type: "interactive",
      subtitle: "Memory Trial",
      title: "The Constant Law",
      question: "Which keyword should you use to declare a player's starting username if it should NEVER be changed?",
      options: [
        "let username = 'Valiant';",
        "const username = 'Valiant';",
        "var username = 'Valiant';",
        "static username = 'Valiant';",
      ],
      answer: 1,
      success: "Precise! 'const' guarantees that the variable cannot be reassigned or mutated accidentally.",
      failure: "Remember: 'const' locks the variable reference so it cannot be changed.",
      explanation: "Use 'const' for identifiers that won't be reassigned. It prevents bugs and clearly communicates your intent.",
    },

    // Scene 6: Math Operators
    {
      type: "lesson",
      subtitle: "Arithmetic of Thunder",
      title: "Basic Math & String Concatenation",
      text: `JavaScript does math using standard operators:
• + (Addition), - (Subtraction), * (Multiplication), / (Division)
• % (Modulo - remainder of division)

The + operator has a double life: when used with strings, it glues (concatenates) them together!`,
      code: `const gold = 50 + 25;          // 75
const attack = 10 * 3;          // 30

// String concatenation
const firstName = "Thunder";
const greeting = "Hail, " + firstName + "!"; // "Hail, Thunder!"

// Modern Template Literals (using backticks \` \` and \${})
const shout = \`Hero \${firstName} carries \${gold} gold pieces!\`;`,
      tip: "Use Template Literals (\`Hello \${name}\`) with backticks for clean, modern string formatting instead of messy + signs!",
      cards: [
        {
          title: "Arithmetic",
          icon: "➕",
          description: "+, -, *, / calculate numbers in memory.",
        },
        {
          title: "Template Strings",
          icon: "📜",
          description: "Backticks \`Hero: \${name}\` inject variables cleanly.",
        },
        {
          title: "Modulo %",
          icon: "➗",
          description: "Calculates remainder: 10 % 3 = 1.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Template Literals
    {
      type: "choice",
      subtitle: "Archmage Syntax",
      title: "The Modern String Rune",
      question: "Which characters are used to create modern JavaScript Template Literals that allow embedded ${variable} expressions?",
      options: [
        "Single quotes (' ')",
        "Double quotes (\" \")",
        "Backticks (` `)",
        "Angle brackets (< >)",
      ],
      answer: 2,
      explanation: "Template literals are enclosed in backticks (` `) and allow embedded expressions using ${expression} syntax.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Awaken the Mountain Mana Reserve",
      subtitle: "Coding Challenge",
      instructions: `Awaken the Mountain Mana Reserve with JavaScript variables!

In the script:
1. Declare a variable: 'const hero = "Thunder Mage";'
2. Declare a let variable: 'let mana = 100;'
3. Deduct 25 mana: 'mana = mana - 25;'
4. Render the status message inside the #result element!`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #121008; color: #facc15; font-family: monospace; padding: 20px; text-align: center; }
    .card { background: #231d0b; border: 2px solid #facc15; padding: 20px; border-radius: 12px; max-width: 400px; margin: 0 auto; }
  </style>
</head>
<body>
  <div class="card">
    <h2>⚡ Mountain Mana Vault</h2>
    <p id="result">Awaiting JavaScript Spark...</p>
  </div>

  <script>
    // 1. Declare const hero = "Thunder Mage";
    const hero = "Thunder Mage";

    // 2. Declare let mana = 100;
    let mana = 100;

    // 3. Deduct 25 mana
    mana = mana - 25;

    // Update the DOM element
    document.getElementById("result").textContent = hero + " has " + mana + " mana remaining!";
  </script>
</body>
</html>`,
      solution: `const hero = "Thunder Mage"`,
      hints: [
        "Use const hero = 'Thunder Mage'; to lock the hero name.",
        "Use let mana = 100; so that mana can be modified.",
        "Deduct mana with mana = mana - 25; before writing to textContent.",
      ],
      xp: 100,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Spark of Logic Awakened!",
      subtitle: "JS Mountains — Lesson 1",
      mentor: "Thunder Peak",
      dialogue: `Well struck, explorer! The first thunderclap rings through the mountains.

You now understand memory in JavaScript—how variables store numbers, text, and booleans, and how const and let keep your state organized.

Next, we climb higher to the Path of Decisions—where your code will learn to choose its own fate!`,
      rewards: [
        { label: "XP Earned", value: "+100 XP" },
        { label: "Title Unlocked", value: "Spark Initiate" },
        { label: "New Skill", value: "JavaScript Variables & Types" },
      ],
    },
  ],
};

export default jsLesson1;
