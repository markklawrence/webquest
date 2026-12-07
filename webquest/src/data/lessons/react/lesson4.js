// =======================================================
// ⚛️ React Castle
// Lesson 4 — Hooks & Lifecycle (Tower of Memory)
// Mentor: Reactor Rex
// =======================================================

const reactLesson4 = {
  id: "react-lesson-4",
  lessonNumber: 4,
  title: "Hooks",
  subtitle: "Tower of Memory",
  quest: "Tower of Memory",
  kingdom: "React Castle",
  mentor: "Reactor Rex",
  difficulty: 4,
  xpReward: 210,
  nextLesson: "react-lesson-5",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter IV",
      title: "The Tower of Memory",
      mentor: "Reactor Rex",
      image: null,
      dialogue: `Climb with me to the highest parapet of React Castle: The Tower of Memory!

Here, the castle reaches beyond its own stone walls to communicate with the outside world: listening for clock chimes, fetching scrolls from distant libraries across the web, and reacting to global window events.

In React, interacting with anything outside the pure render calculation is called a "Side Effect".

To perform side effects safely and manage component lifecycles, React architects summon the almighty hook: useEffect.

Let us master the lifecycle of modern React!`,
    },

    // Scene 2: Concept - What is a Side Effect & useEffect?
    {
      type: "lesson",
      subtitle: "Beyond the Render",
      title: "What is a Side Effect & useEffect?",
      text: `React components are meant to be pure functions that calculate JSX from props and state.

A Side Effect is any operation that touches the world outside that calculation:
• Fetching data from a backend API or server.
• Setting up a timer (setInterval, setTimeout).
• Directly manipulating the browser document (document.title = "...").
• Subscribing to browser events (window resize, scroll).

The useEffect hook lets you run side-effect code AFTER React renders the component to the screen:`,
      code: `import { useState, useEffect } from "react";

function CastleBeacon() {
  const [beaconsLit, setBeaconsLit] = useState(0);

  // Runs after EVERY render by default
  useEffect(() => {
    document.title = \`\${beaconsLit} Beacons Lit - React Castle\`;
  });

  return (
    <button onClick={() => setBeaconsLit(beaconsLit + 1)}>
      Light Beacon ({beaconsLit})
    </button>
  );
}`,
      tip: "useEffect runs AFTER the browser has painted the screen. This ensures side effects don't block the UI or cause stuttering animations!",
      cards: [
        {
          title: "Side Effect",
          icon: "🌐",
          description: "Data fetching, timers, manual DOM, network requests.",
        },
        {
          title: "Post-Render",
          icon: "⏱️",
          description: "useEffect executes after the screen has been updated.",
        },
        {
          title: "Synchronization",
          icon: "🔄",
          description: "Keeps your component in sync with external systems.",
        },
      ],
    },

    // Scene 3: Concept - The Dependency Array
    {
      type: "lesson",
      subtitle: "The Three Sacred Modes",
      title: "The Dependency Array",
      text: `The second argument passed to useEffect is the Dependency Array [ ]. It dictates WHEN your effect should re-run:

1. No Dependency Array:
   useEffect(() => { ... });
   Runs after EVERY single render. (Use sparingly!)

2. Empty Dependency Array []:
   useEffect(() => { ... }, []);
   Runs ONLY ONCE when the component mounts (loads for the first time). Perfect for initial data fetching!

3. With Dependencies [data, userId]:
   useEffect(() => { ... }, [userId]);
   Runs on initial mount AND whenever any variable in the array changes!`,
      code: `// 1. Initial Load Only (Mount)
useEffect(() => {
  fetchCastleStats();
}, []); // Empty array = run once on mount!

// 2. Runs whenever 'heroId' changes
useEffect(() => {
  fetchHeroProfile(heroId);
}, [heroId]); // Only re-fetch if heroId updates!`,
      tip: "Always list every variable, prop, or state that your effect reads inside the dependency array. If you miss one, your effect might use stale data!",
      cards: [
        {
          title: "No Array",
          icon: "♾️",
          description: "Runs on every render. Risk of performance traps.",
        },
        {
          title: "Empty Array []",
          icon: "🎯",
          description: "Runs exactly once on mount. Ideal for initial fetch.",
        },
        {
          title: "Dependencies [x]",
          icon: "👁️",
          description: "Runs on mount & when specified values change.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - React Hooks Lab
    {
      type: "activity",
      activityType: "reactHooksLab",
      title: "Tower of Memory: Hook Lifecycle Lab",
      subtitle: "Hands-on Activity",
      instructions: "Toggle the Hook Status button between 'Running [Active]' and 'Unmounted [Cleanup]'. Notice how the simulated lifecycle listener runs side effects and immediately triggers cleanup logic to prevent memory leaks!",
      mentor: "Reactor Rex",
      kingdomId: "react",
    },

    // Scene 5: Interactive Quiz - Dependency Array
    {
      type: "interactive",
      subtitle: "Tower Exam",
      title: "The Mount Sentinel",
      question: "Which dependency array configuration causes useEffect to execute ONLY ONCE when the component first mounts?",
      options: [
        "Omit the dependency array completely",
        "Pass an empty array: []",
        "Pass [null]",
        "Pass [false]",
      ],
      answer: 1,
      success: "Bullseye! An empty array [] tells React that this effect has zero dependencies, so it never needs to re-run after mount.",
      failure: "Review the three modes: An empty array [] means the effect runs once on mount and never again.",
      explanation: "By providing an empty dependency array [], React knows that the effect doesn't depend on any props or state, executing it solely upon component mount.",
    },

    // Scene 6: Cleanup Functions
    {
      type: "lesson",
      subtitle: "Preventing Memory Leaks",
      title: "The Cleanup Function",
      text: `What happens if your effect sets up a timer with setInterval or listens to window.addEventListener, and the user navigates away?

If you don't clean it up, the timer keeps ticking in the background forever—causing a Memory Leak!

To prevent this, return a Cleanup Function from inside your effect:`,
      code: `useEffect(() => {
  // 1. Setup timer
  const timerId = setInterval(() => {
    console.log("Castle bell rings! 🔔");
  }, 1000);

  // 2. Return cleanup function
  return () => {
    // Runs when component unmounts!
    clearInterval(timerId);
    console.log("Timer cleared safely!");
  };
}, []);`,
      tip: "The returned cleanup function runs when the component is unmounted (removed from the screen) and before re-running the effect on dependency change.",
      cards: [
        {
          title: "return () => { }",
          icon: "🧹",
          description: "The cleanup function returned inside useEffect.",
        },
        {
          title: "Clear Timers",
          icon: "⏱️",
          description: "Clear intervals and timeouts to stop background leaks.",
        },
        {
          title: "Remove Listeners",
          icon: "🎧",
          description: "Remove window event listeners upon component unmount.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Rules of Hooks
    {
      type: "choice",
      subtitle: "Sacred Decrees",
      title: "The Golden Rule of Hooks",
      question: "Where are you allowed to call React Hooks like useState and useEffect?",
      options: [
        "Inside any regular JavaScript loop or if-statement",
        "Only at the top level of React functional components or custom hooks",
        "Inside standard class constructors",
        "Anywhere inside the HTML document",
      ],
      answer: 1,
      explanation: "Hooks must only be called at the top level of React function components or custom hooks. Never call them inside loops, conditions, or nested functions.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Synchronize the Royal Chronicle Timer",
      subtitle: "Coding Challenge",
      instructions: `Set up a useEffect timer with a cleanup function!

In the script:
1. Call 'React.useEffect(() => { ... }, []);'
2. Inside, use 'setInterval' to increment seconds every 1000ms.
3. Return a cleanup function that calls 'clearInterval(interval)'.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #071528; color: #60a5fa; font-family: sans-serif; text-align: center; padding: 20px; }
    .card { background: #0f2744; border: 2px solid #60a5fa; border-radius: 12px; padding: 20px; max-width: 320px; margin: 0 auto; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    function CastleChronicle() {
      const [seconds, setSeconds] = React.useState(0);

      React.useEffect(() => {
        // Setup interval
        const timer = setInterval(() => {
          setSeconds(prev => prev + 1);
        }, 1000);

        // Return cleanup function
        return () => clearInterval(timer);
      }, []);

      return (
        <div className="card">
          <h2>⏳ Royal Chronicle</h2>
          <p>Time Guarding Fortress: {seconds}s</p>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<CastleChronicle />);
  </script>
</body>
</html>`,
      solution: `React.useEffect(() => {`,
      hints: [
        "Use React.useEffect(() => { ... }, []); with an empty dependency array.",
        "Store the timer ID in const timer = setInterval(...).",
        "Return () => clearInterval(timer); to clean up on unmount.",
      ],
      xp: 210,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Tower of Memory Conquered!",
      subtitle: "React Castle — Lesson 4",
      mentor: "Reactor Rex",
      dialogue: `Magnificent ascent, architect!

You have conquered the Tower of Memory! You understand how useEffect coordinates the lifecycle of components, manages API calls, schedules timers, and cleans up after itself to keep applications blazing fast.

Now, descend into the vast Castle Corridors for the final secret of modern React: Client-Side Routing!`,
      rewards: [
        { label: "XP Earned", value: "+210 XP" },
        { label: "Title Unlocked", value: "Tower Chronicler" },
        { label: "New Skill", value: "React useEffect & Lifecycles" },
      ],
    },
  ],
};

export default reactLesson4;
