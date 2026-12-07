// =======================================================
// ⚡ JavaScript Mountains
// Lesson 2 — Conditions & Loops (Path of Decisions)
// Mentor: Thunder Peak
// =======================================================

const jsLesson2 = {
  id: "js-lesson-2",
  lessonNumber: 2,
  title: "Conditions & Loops",
  subtitle: "Path of Decisions",
  quest: "Path of Decisions",
  kingdom: "JavaScript Mountains",
  mentor: "Thunder Peak",
  difficulty: 3,
  xpReward: 130,
  nextLesson: "js-lesson-3",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter II",
      title: "The Mountain Crossroads",
      mentor: "Thunder Peak",
      image: null,
      dialogue: `Look before you, traveler. The mountain ridge splits into two paths.

One path leads through a treacherous blizzard of ice; the other is protected by glowing stone gates that only open for those who carry the key.

Without decision-making, a computer simply runs from top to bottom like a falling pebble.

With conditions—if, else if, and else—your code can think, judge, and choose its own branch! Let us conquer the Path of Decisions.`,
    },

    // Scene 2: Concept - if / else if / else
    {
      type: "lesson",
      subtitle: "Branching Logic",
      title: "The If / Else Decision Tree",
      text: `In JavaScript, 'if' statements evaluate a condition. If the condition is true, the code inside the curly braces runs. If not, it skips to 'else'!

You can chain multiple conditions together using 'else if':`,
      code: `let playerLevel = 15;

if (playerLevel >= 20) {
  console.log("Enter the Summit of Storms!");
} else if (playerLevel >= 10) {
  console.log("You may cross the Mountain Bridge.");
} else {
  console.log("Turn back! Train more in the valley.");
}`,
      tip: "Always use strict equality (===) instead of loose equality (==). Strict equality checks BOTH the value and the type!",
      cards: [
        {
          title: "if (condition)",
          icon: "⚡",
          description: "Runs code block only if condition evaluates to true.",
        },
        {
          title: "else if",
          icon: "🌿",
          description: "Tests an alternative condition if the first was false.",
        },
        {
          title: "else",
          icon: "🛡️",
          description: "The catch-all default fallback branch.",
        },
      ],
    },

    // Scene 3: Comparison & Logical Operators
    {
      type: "lesson",
      subtitle: "The Sacred Runes",
      title: "Comparison & Logical Operators",
      text: `Comparison operators compare two values:
• === (strictly equal to)
• !== (not equal to)
• >, <, >=, <= (greater than, less than)

Logical operators combine multiple conditions:
• && (AND): BOTH conditions must be true
• || (OR): AT LEAST ONE condition must be true
• ! (NOT): Inverts a boolean (true becomes false)`,
      code: `const hasKey = true;
const health = 80;

// Both must be true
if (hasKey && health > 50) {
  console.log("Gate Unlocked!");
}

// At least one must be true
if (health < 20 || hasShield === false) {
  console.log("Danger: Drink a healing potion!");
}`,
      tip: "!hasKey flips true to false. Use it to check for negative conditions: if (!isReady) { return; }",
      cards: [
        {
          title: "=== vs ==",
          icon: "⚖️",
          description: "Use === for strict type and value matching.",
        },
        {
          title: "&& (AND)",
          icon: "🔗",
          description: "All conditions must be satisfied.",
        },
        {
          title: "|| (OR)",
          icon: "🔀",
          description: "At least one condition must be satisfied.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - If-Else Gate Lab
    {
      type: "activity",
      activityType: "jsConditionLab",
      title: "Path of Decisions: If-Else Gate",
      subtitle: "Hands-on Activity",
      instructions: "Operate the Mountain Barrier Gate! Drag the 'keysFound' slider to 3 or higher to satisfy the condition 'if (keysFound >= 3)' and watch the stone barrier unlock in real time!",
      mentor: "Thunder Peak",
      kingdomId: "javascript",
    },

    // Scene 5: Interactive Quiz - Logical AND
    {
      type: "interactive",
      subtitle: "Crossroads Riddle",
      title: "The Double Condition",
      question: "Which operator ensures that BOTH condition A and condition B must be true for the code block to run?",
      options: [
        "A || B",
        "A && B",
        "A != B",
        "A === B",
      ],
      answer: 1,
      success: "Correct! The double ampersand && represents logical AND in JavaScript.",
      failure: "Remember: && means AND (both true). || means OR (either true).",
      explanation: "&& evaluates to true only when both left and right operands evaluate to truthy values.",
    },

    // Scene 6: Loops: for & while
    {
      type: "lesson",
      subtitle: "Cycles of Power",
      title: "Repeating Code with Loops",
      text: `Imagine casting 5 lightning strikes. Instead of copy-pasting the line 5 times, use a loop!

The classic 'for' loop has 3 parts:
for (let i = 0; i < 5; i++)
1. Initializer: let i = 0 (start at 0)
2. Condition: i < 5 (keep looping while i is under 5)
3. Step: i++ (increment i by 1 each round)`,
      code: `// Loops 5 times
for (let i = 1; i <= 5; i++) {
  console.log(\`Lightning strike #\${i} hits the mountain!\`);
}

// Loop through an inventory array
const relics = ["Storm Amulet", "Thunder Blade", "Cloud Cloak"];
for (let i = 0; i < relics.length; i++) {
  console.log("Equipped: " + relics[i]);
}`,
      tip: "i++ is shorthand for i = i + 1. It adds 1 to the counter at the end of each iteration.",
      cards: [
        {
          title: "for loop",
          icon: "🔄",
          description: "Repeats a block of code a set number of times.",
        },
        {
          title: "i++",
          icon: "📈",
          description: "Increments the counter by 1 after each loop cycle.",
        },
        {
          title: "array.length",
          icon: "📏",
          description: "Loops through every item in a list automatically.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Loops
    {
      type: "choice",
      subtitle: "Loop Inspection",
      title: "Counting the Strikes",
      question: "How many times will this loop execute: for (let i = 0; i < 4; i++) { ... }?",
      options: [
        "3 times",
        "4 times (for i = 0, 1, 2, 3)",
        "5 times",
        "Infinitely",
      ],
      answer: 1,
      explanation: "The loop starts at i = 0 and continues while i < 4. It executes for i = 0, 1, 2, and 3, which is exactly 4 iterations.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Guard the Mountain Pass",
      subtitle: "Coding Challenge",
      instructions: `Program the Mountain Pass Guard!

In the script:
1. Declare: 'const playerStamina = 60;'
2. Write an if/else condition:
   - If playerStamina >= 50, set text to: 'Path Granted: You may climb.'
   - Otherwise, set text to: 'Exhausted: Rest at camp.'`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #151108; color: #facc15; font-family: monospace; padding: 20px; text-align: center; }
    .card { background: #231b09; border: 2px solid #facc15; padding: 20px; border-radius: 12px; max-width: 420px; margin: 0 auto; }
  </style>
</head>
<body>
  <div class="card">
    <h2>🏔️ Mountain Gate Sentry</h2>
    <p id="gate-status">Checking Stamina...</p>
  </div>

  <script>
    const playerStamina = 60;
    const gate = document.getElementById("gate-status");

    // Check stamina with if / else
    if (playerStamina >= 50) {
      gate.textContent = "Path Granted: You may climb.";
      gate.style.color = "#4ade80";
    } else {
      gate.textContent = "Exhausted: Rest at camp.";
      gate.style.color = "#f87171";
    }
  </script>
</body>
</html>`,
      solution: `playerStamina >= 50`,
      hints: [
        "Use if (playerStamina >= 50) { ... } else { ... } to branch the logic.",
        "Set gate.textContent to the appropriate status string inside each branch.",
      ],
      xp: 130,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Path of Decisions Mastered!",
      subtitle: "JS Mountains — Lesson 2",
      mentor: "Thunder Peak",
      dialogue: `Outstanding instinct, mountain conqueror!

Your code can now make decisions on its own using if/else logic, logical operators, and loop repetitions.

Ahead lies the ancient peak where mages forge reusable incantations—the realm of Functions!`,
      rewards: [
        { label: "XP Earned", value: "+130 XP" },
        { label: "Title Unlocked", value: "Gate Keeper of Logic" },
        { label: "New Skill", value: "Conditions & Loops" },
      ],
    },
  ],
};

export default jsLesson2;
