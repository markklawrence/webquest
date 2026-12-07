// =======================================================
// ⚛️ React Castle
// Lesson 3 — State (Living Tapestries)
// Mentor: Reactor Rex
// =======================================================

const reactLesson3 = {
  id: "react-lesson-3",
  lessonNumber: 3,
  title: "State",
  subtitle: "Living Tapestries",
  quest: "Living Tapestries",
  kingdom: "React Castle",
  mentor: "Reactor Rex",
  difficulty: 4,
  xpReward: 180,
  nextLesson: "react-lesson-4",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter III",
      title: "The Living Tapestries",
      mentor: "Reactor Rex",
      image: null,
      dialogue: `Step closely to the castle tapestries, architect!

Look upon them. They are not woven from ordinary wool; their threads shimmer, shift, and re-weave themselves whenever a gust of wind passes through the corridors.

In your previous lessons, components displayed fixed props passed from their parents. But real applications are alive! Scores increase, modal windows open and close, shopping carts fill with potions, and counters tick upward.

In React, a component's personal, interactive memory is called State. Whenever state changes, React instantly re-renders the component to reflect the new reality.

Let us harness the quintessential React Hook: useState!`,
    },

    // Scene 2: Concept - What is State vs Props?
    {
      type: "lesson",
      subtitle: "Internal Memory",
      title: "Props vs. State: The Core Distinction",
      text: `Understanding the difference between Props and State is the heart of React:

• Props: Data passed IN from the outside (like function arguments). The component receiving them cannot change them.
• State: Data held INSIDE the component (like internal memory). The component owns, controls, and can update its own state anytime!

When State updates:
1. You call a setter function (e.g. setCount(count + 1)).
2. React schedules a re-render.
3. The component function runs again with the new state value.
4. React calculates the difference (diffing) in the Virtual DOM and updates ONLY the exact HTML element that changed in the real browser DOM!`,
      code: `import { useState } from "react";

function CastleCounter() {
  // 1. Declare state variable and its updater function
  const [guards, setGuards] = useState(5);

  return (
    <div className="barracks">
      <h3>Castle Defenders: {guards}</h3>
      {/* 2. Call updater to trigger a reactive re-render! */}
      <button onClick={() => setGuards(guards + 1)}>
        Recruit Defender (+1)
      </button>
    </div>
  );
}`,
      tip: "NEVER do `guards = guards + 1` directly! React won't know the value changed and your screen won't update. ALWAYS use the setter function `setGuards(...)`!",
      cards: [
        {
          title: "useState()",
          icon: "🧠",
          description: "Returns an array with [currentValue, setterFunction].",
        },
        {
          title: "Reactivity",
          icon: "⚡",
          description: "Calling setter triggers instantaneous Virtual DOM diffing.",
        },
        {
          title: "Isolated",
          icon: "🛡️",
          description: "Each component instance owns its own independent state memory.",
        },
      ],
    },

    // Scene 3: Concept - useState Deep Dive
    {
      type: "lesson",
      subtitle: "The Anatomy of useState",
      title: "Syntax & State Updates",
      text: `Let's break down the array destructuring syntax used by useState:

const [value, setValue] = useState(initialValue);

1. value: The current state value during this render cycle.
2. setValue: The dispatcher function you call to update the value and trigger a re-render.
3. initialValue: The starting value used ONLY during the component's initial mount.

State can hold ANY JavaScript data type: numbers, strings, booleans, arrays, or objects!`,
      code: `// Boolean toggle (e.g. open/closed drawbridge)
const [isOpen, setIsOpen] = useState(false);

// Text input state
const [playerName, setPlayerName] = useState("");

// Updating state based on previous state safely
setCount(prevCount => prevCount + 1);

// Toggle boolean state
setIsOpen(prev => !prev);`,
      tip: "When your new state depends on the previous state, pass an updater function (e.g. `setCount(prev => prev + 1)`). This avoids race conditions with asynchronous state batching!",
      cards: [
        {
          title: "Initial State",
          icon: "🌱",
          description: "Passed as the argument to useState(initialValue).",
        },
        {
          title: "Functional Updates",
          icon: "🔄",
          description: "setCount(prev => prev + 1) guarantees freshest state.",
        },
        {
          title: "Batching",
          icon: "📦",
          description: "React batches multiple state updates into a single re-render for speed.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - React State Lab
    {
      type: "activity",
      activityType: "reactStateLab",
      title: "Living Tapestries: State Reactor Lab",
      subtitle: "Hands-on Activity",
      instructions: "Click the '+ Increment State (setCount)' button and watch the reactive state value update live. Notice how the Virtual DOM diffs and re-renders the element instantaneously without any full page reload!",
      mentor: "Reactor Rex",
      kingdomId: "react",
    },

    // Scene 5: Interactive Quiz - State Mutability
    {
      type: "interactive",
      subtitle: "Tapestry Law",
      title: "Direct Mutation Forbidden",
      question: "What happens if you write `count = count + 1` instead of calling `setCount(count + 1)` in a React component?",
      options: [
        "The computer shuts down immediately",
        "React updates the screen twice as fast",
        "The variable changes in memory, but React is never notified and the UI will NOT re-render",
        "React automatically converts it into a setter call",
      ],
      answer: 2,
      success: "Precise! React relies on the setter function (setCount) to schedule a re-render. Direct assignment bypasses React's reactivity engine.",
      failure: "Remember: Direct mutation does NOT notify React. You MUST use the setter function to trigger a re-render!",
      explanation: "React components re-render only when state changes are dispatched via setter functions. Direct mutations don't trigger the reconciliation cycle, leaving the UI stale.",
    },

    // Scene 6: Updating Objects and Arrays in State
    {
      type: "lesson",
      subtitle: "Immutability & Spread",
      title: "Updating Objects & Arrays in State",
      text: `Because state must be treated as immutable, you must never modify an existing array or object in place (e.g. no array.push() or user.age = 30).

Instead, create a NEW copy using the JavaScript Spread Operator (...):`,
      code: `// Updating an Object in State
const [hero, setHero] = useState({ name: "Rex", level: 1 });

function levelUp() {
  // Copy old properties with ..., then override 'level'
  setHero({ ...hero, level: hero.level + 1 });
}

// Updating an Array in State
const [spells, setSpells] = useState(["Fireball", "Frostbolt"]);

function addSpell(newSpell) {
  // Create a brand new array copying existing items
  setSpells([...spells, newSpell]);
}`,
      tip: "Think of React state as a photo album: instead of drawing with marker over an old photo, you take a brand new photo with the updated scene!",
      cards: [
        {
          title: "Spread Operator ...",
          icon: "✨",
          description: "Clones properties/elements into a fresh copy.",
        },
        {
          title: "No In-Place Mutation",
          icon: "🚫",
          description: "Avoid .push(), .pop(), .splice() on state arrays.",
        },
        {
          title: "Array Filters",
          icon: "🧹",
          description: "Use .filter() and .map() to produce new array copies.",
        },
      ],
    },

    // Scene 7: Choice Quiz - useState Return Type
    {
      type: "choice",
      subtitle: "Hook Geometry",
      title: "useState Return Signature",
      question: "What does the `useState()` hook return when called in a component?",
      options: [
        "A single number representing the render count",
        "An object with { get, set } methods",
        "An array containing two elements: [currentState, setterFunction]",
        "A Promise that resolves when the DOM updates",
      ],
      answer: 2,
      explanation: "useState returns an array with two items: the current state value, and a state setter function to update it.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Forge the Castle Defense Counter",
      subtitle: "Coding Challenge",
      instructions: `Build a reactive counter using useState!

In the script:
1. Initialize state: 'const [defenders, setDefenders] = React.useState(10);'
2. Attach an onClick handler to the button that calls 'setDefenders(defenders + 1)'.
3. Display the count dynamically inside the <h3> tag!`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #071528; color: #60a5fa; font-family: sans-serif; text-align: center; padding: 20px; }
    .card { background: #0f2744; border: 2px solid #60a5fa; border-radius: 12px; padding: 20px; max-width: 320px; margin: 0 auto; }
    button { background: #3b82f6; color: white; border: none; padding: 10px 18px; border-radius: 8px; font-weight: bold; cursor: pointer; }
    button:hover { background: #2563eb; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    function CastleRamparts() {
      // 1. Initialize state with 10 defenders
      const [defenders, setDefenders] = React.useState(10);

      return (
        <div className="card">
          <h2>🛡️ Castle Ramparts</h2>
          <h3>Active Defenders: {defenders}</h3>
          {/* 2. Call setter on click */}
          <button onClick={() => setDefenders(defenders + 1)}>
            Recruit Guard (+1)
          </button>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<CastleRamparts />);
  </script>
</body>
</html>`,
      solution: `const [defenders, setDefenders] = React.useState(10)`,
      hints: [
        "Declare state using const [defenders, setDefenders] = React.useState(10);",
        "In the button, use onClick={() => setDefenders(defenders + 1)}",
        "Render {defenders} inside the <h3> tag.",
      ],
      xp: 180,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "State Sorcery Mastered!",
      subtitle: "React Castle — Lesson 3",
      mentor: "Reactor Rex",
      dialogue: `Incredible work, architect!

Your components are now alive with reactive memory! They track user actions, remember counts and strings, and update the Virtual DOM with surgical precision.

Next, we climb to the Tower of Memory to command component lifecycles and side effects with useEffect!`,
      rewards: [
        { label: "XP Earned", value: "+180 XP" },
        { label: "Title Unlocked", value: "State Magician" },
        { label: "New Skill", value: "React useState & Reactivity" },
      ],
    },
  ],
};

export default reactLesson3;
