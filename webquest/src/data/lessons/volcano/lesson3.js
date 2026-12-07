// =======================================================
// 🌋 Macro Challenge Volcano
// Lesson 3 — Debugging (Extinguishing Bugs)
// Mentor: Volcano Lord
// =======================================================

const volcanoLesson3 = {
  id: "volcano-lesson-3",
  lessonNumber: 3,
  title: "Debugging",
  subtitle: "Extinguishing Bugs",
  quest: "Extinguishing Bugs",
  kingdom: "Macro Challenge Volcano",
  mentor: "Volcano Lord",
  difficulty: 5,
  xpReward: 250,
  nextLesson: "volcano-lesson-4",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter III",
      title: "The Fire Pit of Exceptions",
      mentor: "Volcano Lord",
      image: null,
      dialogue: `HALT! Look into the bubbling magma!

Do you hear that hissing? That acrid smoke?

It is the bane of every software engineer since the dawn of computing: BUGS!

A misplaced semicolon, an undefined variable, a missing closing tag—any of these can bring an entire digital empire crashing down into a blank white screen.

Amateur coders panic when an error occurs. Master engineers smile, open their Browser DevTools, decipher the stack trace, and extinguish the bug with cold, calculated precision.

Draw your debugger and let us hunt down volcanic bugs!`,
    },

    // Scene 2: Concept - Browser DevTools Power
    {
      type: "lesson",
      subtitle: "The Inspector's Lens",
      title: "Mastering Browser DevTools",
      text: `Every modern browser (Chrome, Firefox, Edge, Safari) comes equipped with built-in Developer Tools (F12 or Ctrl+Shift+I / Cmd+Option+I).

The Key DevTools Panels:
1. Console: The nerve center for JavaScript execution. Displays errors, warnings, and outputs from console.log().
2. Elements / Inspector: Live DOM tree view! Inspect HTML structure, tweak CSS styles in real time, and inspect box-model margins/padding.
3. Network: Tracks all HTTP requests (fetching images, JSON data, API latency, and 404 errors).
4. Sources / Debugger: Pause code execution with breakpoints, step through lines one by one, and inspect variable values in memory!`,
      code: `// 1. Console diagnostics
console.log("Normal informational log");
console.warn("⚠️ Warning: low mana!");
console.error("💥 Fatal: Cannot read property of undefined!");
console.table([{ name: "Arthur", hp: 100 }, { name: "Merlin", hp: 60 }]);

// 2. The debugger keyword: pauses execution in DevTools!
function calculateDamage(base, multiplier) {
  debugger; // Browser execution PAUSES right here!
  return base * multiplier;
}`,
      tip: "Right-click ANY element on any webpage in the world and choose 'Inspect' to see how the creators styled it! DevTools is your free classroom.",
      cards: [
        {
          title: "Console Tab",
          icon: "📟",
          description: "Read stack traces and run experimental code snippets live.",
        },
        {
          title: "Elements Tab",
          icon: "🔍",
          description: "Live-edit CSS styles and inspect DOM layout dimensions.",
        },
        {
          title: "Sources & Breakpoints",
          icon: "⏸️",
          description: "Freeze execution to examine in-memory variable values.",
        },
      ],
    },

    // Scene 3: Concept - Common JavaScript Errors
    {
      type: "lesson",
      subtitle: "Deciphering the Red Text",
      title: "The Three Most Common JS Exceptions",
      text: `When JavaScript throws a red error in your console, don't close your eyes—read the error message and the line number!

1. SyntaxError:
   Invalid code grammar that prevents the script from running.
   Example: Missing closing brace or parenthesis (Unexpected token).

2. ReferenceError:
   Attempting to use a variable or function that was never declared.
   Example: conosle.log() or calling questName before declaring it.

3. TypeError:
   Attempting an operation on an incompatible type (usually calling a method on null or undefined).
   Example: Cannot read properties of undefined (reading 'map').`,
      code: `// 1. ReferenceError: 'user' is not defined
console.log(user); 

// 2. TypeError: Calling something that isn't a function
const score = 100;
score(); // TypeError: score is not a function

// 3. TypeError: Accessing property on undefined (Most common in React!)
const knight = undefined;
console.log(knight.name); // 💥 TypeError!

// The Modern Fix: Optional Chaining (?.)
console.log(knight?.name); // Safely returns undefined without crashing!`,
      tip: "Optional Chaining (`?.`) is your best friend when working with asynchronous APIs! If data hasn't loaded yet, `user?.profile?.avatar` avoids fatal crashes.",
      cards: [
        {
          title: "SyntaxError",
          icon: "❌",
          description: "Grammar mistake in code syntax. Script cannot parse.",
        },
        {
          title: "ReferenceError",
          icon: "❓",
          description: "Referencing an undeclared or misspelled identifier.",
        },
        {
          title: "TypeError",
          icon: "💥",
          description: "Performing operations on null or undefined values.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Volcano Debug Lab
    {
      type: "activity",
      activityType: "volcanoDebugLab",
      title: "Extinguishing Bugs: DevTools Bug Hunt",
      subtitle: "Hands-on Activity",
      instructions: "Inspect the volcanic error log: a critical typo 'conosle.log()' has triggered a catastrophic TypeError! Click the 'Fix Typo in DevTools' button to repair the syntax and extinguish the red alarm!",
      mentor: "Volcano Lord",
      kingdomId: "volcano",
    },

    // Scene 5: Interactive Quiz - Stack Traces
    {
      type: "interactive",
      subtitle: "Debugger's Trial",
      title: "The Stack Trace Navigator",
      question: "When a JavaScript error appears in the DevTools console, what does the file name and number at the end of the error line (e.g., 'App.jsx:42') tell you?",
      options: [
        "The version number of your operating system",
        "The exact file and line number where the error occurred",
        "The amount of RAM the computer has left",
        "The number of visitors on your website",
      ],
      answer: 1,
      success: "Bullseye! The stack trace pinpoints the exact file and line number that triggered the exception, allowing you to jump straight to the crime scene.",
      failure: "Remember: File and line numbers in console errors indicate the exact location in your source code where execution failed.",
      explanation: "A stack trace reveals the exact execution path and file/line location (e.g. App.jsx line 42) where the runtime error was thrown.",
    },

    // Scene 6: Defensive Coding & Error Boundaries
    {
      type: "lesson",
      subtitle: "Shielding Against Failures",
      title: "Defensive Programming & Try/Catch",
      text: `Great developers don't just fix bugs—they anticipate them and write defensive code that fails gracefully:

1. try...catch blocks: Wrap dangerous operations (like parsing JSON or network requests) to catch exceptions without crashing the app.
2. Default Fallbacks: Always provide fallback values for props and state.
3. React Error Boundaries: Catch errors in child component trees and render a friendly recovery screen instead of a blank page!`,
      code: `// Safe JSON parsing with try...catch
function parseSaveData(rawJson) {
  try {
    const data = JSON.parse(rawJson);
    return data;
  } catch (error) {
    console.error("Corrupted save file detected:", error);
    // Graceful fallback!
    return { level: 1, gold: 0 };
  }
}`,
      tip: "Never leave an empty catch block! Always log or display the caught error so you aren't silently swallowing bugs in production.",
      cards: [
        {
          title: "try / catch",
          icon: "🛡️",
          description: "Intercept and handle runtime exceptions gracefully.",
        },
        {
          title: "Fallback UI",
          icon: "🛟",
          description: "Show a helpful message instead of crashing the app.",
        },
        {
          title: "Console Tables",
          icon: "📊",
          description: "console.table() renders complex arrays cleanly.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Optional Chaining
    {
      type: "choice",
      subtitle: "Syntax Antidote",
      title: "The Null Shield",
      question: "Which JavaScript operator prevents 'Cannot read properties of undefined' crashes by safely short-circuiting if a value is nullish?",
      options: [
        "The Double Bang (!!)",
        "The Optional Chaining operator (?.)",
        "The Arrow operator (=>)",
        "The Modulo operator (%)",
      ],
      answer: 1,
      explanation: "The optional chaining operator (?.) short-circuits and returns undefined if the preceding property is null or undefined, avoiding runtime TypeErrors.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Extinguish the Volcanic Syntax Error",
      subtitle: "Coding Challenge",
      instructions: `Fix the broken code to extinguish the bug!

In the starter code:
1. Fix the typo 'conosle.log' to 'console.log'.
2. Use optional chaining 'warrior?.title' so reading properties on null doesn't crash.
3. Render the warrior's status to the DOM.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #120502; color: #f97316; font-family: monospace; text-align: center; padding: 20px; }
    .box { background: #260a04; border: 2px solid #f97316; padding: 20px; border-radius: 12px; max-width: 340px; margin: 0 auto; }
  </style>
</head>
<body>
  <div class="box">
    <h2>🛠️ Debugging Lab</h2>
    <p id="output">Running diagnostics...</p>
  </div>

  <script>
    const warrior = { name: "Ignis", title: "Pyromancer" };

    // 1. Fix typo to console.log
    console.log("Diagnosing warrior:", warrior);

    // 2. Safe property reading
    const title = warrior?.title || "Unknown";

    document.getElementById("output").textContent = "Bug Extinguished: Warrior is " + title;
  </script>
</body>
</html>`,
      solution: `console.log("Diagnosing warrior:", warrior)`,
      hints: [
        "Make sure console is spelled c-o-n-s-o-l-e.",
        "Use warrior?.title to read properties safely.",
        "Update the textContent of the output element.",
      ],
      xp: 250,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Bugs Extinguished!",
      subtitle: "Volcano — Lesson 3",
      mentor: "Volcano Lord",
      dialogue: `THE FLAMES SUBSIDE INTO A STEADY GLOW!

You have mastered the developer's greatest weapon: DevTools. You no longer fear red console messages; you read stack traces like ancient cartography and crush bugs before they can harm your users.

Now, lift your eyes to the volcano's peak. It is time to package your application and launch it live for the entire World Wide Web to see!`,
      rewards: [
        { label: "XP Earned", value: "+250 XP" },
        { label: "Title Unlocked", value: "Bug Exterminator Supreme" },
        { label: "New Skill", value: "Browser DevTools & Stack Trace Debugging" },
      ],
    },
  ],
};

export default volcanoLesson3;
