// =======================================================
// ⚡ JavaScript Mountains
// Lesson 3 — Functions (Spells of Repeatability)
// Mentor: Thunder Peak
// =======================================================

const jsLesson3 = {
  id: "js-lesson-3",
  lessonNumber: 3,
  title: "Functions",
  subtitle: "Spells of Repeatability",
  quest: "Spells of Repeatability",
  kingdom: "JavaScript Mountains",
  mentor: "Thunder Peak",
  difficulty: 3,
  xpReward: 160,
  nextLesson: "js-lesson-4",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter III",
      title: "The Spells of Repeatability",
      mentor: "Thunder Peak",
      image: null,
      dialogue: `Listen well, apprentice. An archmage does not weave the elements from scratch each time lightning is summoned.

Instead, they give the spell a name. They define its formula once, and invoke it by name whenever battle begins.

In JavaScript, this ancient art is called a Function.

A function is a reusable block of code that takes inputs (parameters), computes a task, and returns an answer!`,
    },

    // Scene 2: Concept - Anatomy of a Function
    {
      type: "lesson",
      subtitle: "The Sacred Incantation",
      title: "Anatomy of a Function",
      text: `A function has 4 main parts:
1. function keyword: Tells JavaScript you are declaring a function.
2. Function Name: A descriptive camelCase name (e.g. castLightning, calculateDamage).
3. Parameters: Inputs inside parentheses (param1, param2).
4. Function Body: The curly braces { } containing the code to execute.`,
      code: `// 1. Defining the function
function castLightning(target, power) {
  const damage = power * 25;
  return \`Lightning strikes \${target} for \${damage} damage!\`;
}

// 2. Calling (invoking) the function
const battleReport = castLightning("Mountain Troll", 3);
console.log(battleReport);`,
      tip: "Defining a function does NOT run it! You must call (invoke) it by adding parentheses at the end: castLightning('Dragon', 5);",
      cards: [
        {
          title: "function name()",
          icon: "🪄",
          description: "Declares the reusable recipe in memory.",
        },
        {
          title: "Parameters",
          icon: "📥",
          description: "Inputs passed into the function inside ( ).",
        },
        {
          title: "return",
          icon: "📤",
          description: "Hands the calculated output back to the caller.",
        },
      ],
    },

    // Scene 3: The return Keyword
    {
      type: "lesson",
      subtitle: "Returning Power",
      title: "The 'return' Keyword",
      text: `When a function finishes its computation, it uses 'return' to send the result back to whoever called it.

Two critical rules about 'return':
1. 'return' immediately STOPS the function! Any code written after return will never execute.
2. If a function doesn't have a return statement, it returns 'undefined' by default.`,
      code: `function addGold(currentGold, reward) {
  const newTotal = currentGold + reward;
  return newTotal; // Sends the new total back!
  console.log("This will NEVER run!"); // unreachable!
}

const myGold = addGold(50, 20); // myGold is now 70!`,
      tip: "Think of a function like a magical vending machine: you pass in inputs (coins/buttons), and it returns the result (a soda)!",
      cards: [
        {
          title: "Output Delivery",
          icon: "💎",
          description: "return passes computed values out of the function.",
        },
        {
          title: "Exit Hatch",
          icon: "🚪",
          description: "Execution stops immediately at the return statement.",
        },
        {
          title: "Default undefined",
          icon: "❓",
          description: "Functions without return produce undefined.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Spell Caster Lab
    {
      type: "activity",
      activityType: "jsFunctionLab",
      title: "Spells of Repeatability: Spell Caster",
      subtitle: "Hands-on Activity",
      instructions: "Cast modular spells with functions! Pick a spell argument (ThunderStrike, Blizzard, SolarFlare), drag the power multiplier, and click '⚡ Execute castSpell()' to test real function returns in real-time!",
      mentor: "Thunder Peak",
      kingdomId: "javascript",
    },

    // Scene 5: Interactive Quiz - Return Keyword
    {
      type: "interactive",
      subtitle: "Archmage Inspection",
      title: "The Unreachable Code",
      question: "What happens to code written directly AFTER a return statement inside a function?",
      options: [
        "It runs twice as fast.",
        "It is ignored and never executes.",
        "It throws a syntax error immediately.",
        "It runs only if an error occurs.",
      ],
      answer: 1,
      success: "Exactly! The return statement immediately terminates function execution.",
      failure: "Remember: 'return' is the final exit door of a function.",
      explanation: "A return statement ends function execution immediately, returning the specified value to the function caller.",
    },

    // Scene 6: Modern Arrow Functions
    {
      type: "lesson",
      subtitle: "Modern Craft",
      title: "Arrow Functions: () => { }",
      text: `ES6 introduced Arrow Functions—a sleek, compact shorthand syntax for writing functions.

Instead of writing the full word 'function', you use the arrow symbol: =>`,
      code: `// Traditional Function:
function square(n) {
  return n * n;
}

// Arrow Function:
const squareArrow = (n) => {
  return n * n;
};

// One-liner Arrow Function (implicit return!):
const double = (n) => n * 2;`,
      tip: "Arrow functions with single-expression bodies don't even need curly braces or the 'return' keyword—the result is returned automatically!",
      cards: [
        {
          title: "() => { }",
          icon: "🏹",
          description: "Compact modern syntax for declaring functions.",
        },
        {
          title: "Implicit Return",
          icon: "⚡",
          description: "(x) => x * 2 returns x * 2 automatically in one line.",
        },
        {
          title: "First-Class",
          icon: "📦",
          description: "Functions can be saved in variables and passed around.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Arrow Functions
    {
      type: "choice",
      subtitle: "Syntax Mastery",
      title: "The Arrow Symbol",
      question: "Which token is used to create an ES6 arrow function?",
      options: [
        "->",
        "=>",
        "~>",
        "==>",
      ],
      answer: 1,
      explanation: "Arrow functions use the 'fat arrow' syntax '=>' consisting of an equals sign followed by a greater-than sign.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Forge the Attack Spell Function",
      subtitle: "Coding Challenge",
      instructions: `Forge an attack spell calculation function!

In the script:
1. Define a function: 'function calculateDamage(base, bonus) { ... }'
2. Return the sum: 'return base + bonus;'
3. Call the function with (40, 15) and display the result in #spell-output!`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #130f06; color: #facc15; font-family: monospace; padding: 20px; text-align: center; }
    .card { background: #221a08; border: 2px solid #facc15; padding: 20px; border-radius: 12px; max-width: 400px; margin: 0 auto; }
  </style>
</head>
<body>
  <div class="card">
    <h2>🪄 Spell Forge</h2>
    <p id="spell-output">Awaiting spell execution...</p>
  </div>

  <script>
    // 1. Define the calculateDamage function
    function calculateDamage(base, bonus) {
      return base + bonus;
    }

    // 2. Call the function and update DOM
    const totalPower = calculateDamage(40, 15);
    document.getElementById("spell-output").textContent = "Total Spell Power: " + totalPower + " DMG!";
  </script>
</body>
</html>`,
      solution: `calculateDamage`,
      hints: [
        "Define the function using function calculateDamage(base, bonus) { return base + bonus; }",
        "Invoke it with calculateDamage(40, 15) to get 55 damage.",
      ],
      xp: 160,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Spells of Repeatability Mastered!",
      subtitle: "JS Mountains — Lesson 3",
      mentor: "Thunder Peak",
      dialogue: `Magnificent spellcraft, archmage! You now command functions, parameters, return statements, and arrow functions.

Now, we prepare for the most exhilarating transformation in all of web development:

Connecting JavaScript logic directly to HTML webpage elements—the Document Object Model!`,
      rewards: [
        { label: "XP Earned", value: "+160 XP" },
        { label: "Title Unlocked", value: "Spell Weaver" },
        { label: "New Skill", value: "JavaScript Functions & Arrow Syntax" },
      ],
    },
  ],
};

export default jsLesson3;
