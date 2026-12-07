// =======================================================
// 🌋 Macro Challenge Volcano
// Lesson 5 — Final Boss Quest (Volcano Overlord)
// Mentor: Volcano Lord
// =======================================================

const volcanoLesson5 = {
  id: "volcano-lesson-5",
  lessonNumber: 5,
  title: "Final Boss Quest",
  subtitle: "Volcano Overlord",
  quest: "Volcano Overlord",
  kingdom: "Macro Challenge Volcano",
  mentor: "Volcano Lord",
  difficulty: 5,
  xpReward: 500,
  nextLesson: null,
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter V",
      title: "The Crucible of the Overlord",
      mentor: "Volcano Lord",
      image: null,
      dialogue: `THE CRUST CRACKS BENEATH YOUR BOOTS! THE VOLCANO OVERLORD HAS AWAKENED!

Deep within the core of Mount Magma, the ultimate manifestation of buggy code, unclosed tags, cascading specificity conflicts, and unhandled promise rejections takes physical form!

This is no ordinary trial. You cannot defeat the Overlord with HTML alone. You cannot repel its magma with CSS alone. Nor can JavaScript or React stand by themselves.

Here, at the climax of your journey, all five realms must unite:
• Semantic HTML forms your unbreakable shield.
• Responsive CSS weaves your impervious armor.
• JavaScript logic channels your lightning strikes.
• React component state commands your ultimate arsenal.

Draw your keyboard, engineer. The fate of the WebQuest realm rests in your hands!`,
    },

    // Scene 2: Concept - Full-Stack Modern Web Synthesis
    {
      type: "lesson",
      subtitle: "The Grand Synthesis",
      title: "The Modern Web Architecture Stack",
      text: `Every professional web application is an interconnected symphony of the technologies you have mastered:

1. HTML (The Skeleton): Gives semantic meaning and accessible structure to content (<main>, <article>, <form>, <button>).
2. CSS (The Skin & Armor): Controls typography, fluid layouts (Flexbox & Grid), color harmonies, and responsive media queries.
3. JavaScript (The Nervous System): Delivers interactive logic, event handling, asynchronous API fetches, and algorithmic computations.
4. React (The Reactive Heart): Organizes complex applications into declarative, reusable components that automatically sync with reactive state and route across seamless Single-Page transitions.`,
      code: `// The Unified Web Architecture:
function WebMasterpiece() {
  const [power, setPower] = React.useState(100);

  return (
    <article className="realm-card">      {/* HTML Semantic Element */}
      <h1 className="title-gradient">      {/* CSS Styling & Layout */}
        WebQuest Citadel
      </h1>
      <button 
        onClick={() => setPower(p => p + 10)} /* JS Logic & React State */
        className="action-btn"
      >
        Channel Power ({power}%)
      </button>
    </article>
  );
}`,
      tip: "A true web engineer does not treat these languages as separate silos. They see a single, continuous canvas where structure, style, and logic flow together harmoniously.",
      cards: [
        {
          title: "Semantic Skeleton",
          icon: "🦴",
          description: "Accessible, SEO-ready HTML tags that structure your digital realm.",
        },
        {
          title: "Visual Armor",
          icon: "🛡️",
          description: "Pixel-perfect CSS Flexbox, Grid, transitions, and responsive tokens.",
        },
        {
          title: "Reactive Brain",
          icon: "⚡",
          description: "JavaScript algorithms and React state driving instant, fluid user interactions.",
        },
      ],
    },

    // Scene 3: Concept - Production Engineering Mindset
    {
      type: "lesson",
      subtitle: "Mastery Mindset",
      title: "Principles of Senior Web Engineers",
      text: `Conquering the Macro Volcano signifies stepping from novice coder to true web architect. Embrace these core engineering principles:

• DRY (Don't Repeat Yourself): Abstract repeated markup and logic into reusable components and utility functions.
• Performance First: Optimize assets, leverage lazy loading, minimize unnecessary re-renders, and tree-shake production bundles.
• Defensive Programming: Always expect unpredictable user input, network failures, and null values with optional chaining (?.) and fallbacks.
• Accessibility (a11y): Ensure all humans, regardless of device or ability, can navigate your creations via keyboard navigation and screen readers.`,
      code: `// Senior Engineering Patterns:
// 1. Reusable & typed component design
// 2. Defensive state management
// 3. Graceful degradation
function SafeUserProfile({ user }) {
  // Defensive fallbacks prevent runtime crashes
  const displayName = user?.name ?? "Anonymous Explorer";
  const avatar = user?.avatar ?? "/default-avatar.png";

  return (
    <div className="flex items-center gap-3 p-4 rounded-xl">
      <img src={avatar} alt={displayName} className="w-10 h-10 rounded-full" />
      <span className="font-bold text-white">{displayName}</span>
    </div>
  );
}`,
      tip: "Great code is not code that merely works—it is code that is readable, maintainable, resilient, and enjoyable for your team to build upon.",
      cards: [
        {
          title: "Resilient Code",
          icon: "💎",
          description: "Write defensive checks and handle edge cases before they become bug reports.",
        },
        {
          title: "Performance Budget",
          icon: "🏎️",
          description: "Keep bundles tiny and interactions instant (under 100ms response time).",
        },
        {
          title: "Universal Access",
          icon: "🌐",
          description: "Build for every screen, every browser, and every human explorer.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Volcano Boss Lab
    {
      type: "activity",
      activityType: "volcanoBossLab",
      title: "The Battle of the Overlord: Integrated Web Strike",
      subtitle: "Hands-on Boss Battle",
      instructions: "The Volcano Overlord is roaring in the magma chamber! Click the '💥 Integrated Web Attack' command to strike with HTML structure, CSS layouts, and JavaScript state until its health bar is completely depleted!",
      mentor: "Volcano Lord",
      kingdomId: "volcano",
    },

    // Scene 5: Interactive Quiz - Core Web Architecture
    {
      type: "interactive",
      subtitle: "Grandmaster Exam — Phase 1",
      question: "In a modern React application, what is the primary benefit of the Virtual DOM and declarative rendering?",
      options: [
        "It eliminates the need for any CSS styling in your application.",
        "It diffs state changes in memory and updates only the necessary real DOM nodes, preventing expensive full-page reflows.",
        "It automatically deploys your project to Vercel without writing code.",
        "It converts JavaScript directly into machine bytecode for the operating system.",
      ],
      answer: 1,
      explanation: "React's Virtual DOM compares the previous virtual tree with the new virtual tree (diffing) and batches minimal mutations to the real browser DOM, ensuring blazing fast UI updates.",
    },

    // Scene 6: Concept - The Complete Journey
    {
      type: "lesson",
      subtitle: "The Odyssey",
      title: "The Journey of Five Realms",
      text: `Cast your mind back to the moment you first set foot in the HTML Forest:
• In HTML Forest, you forged your very first tags: <h1>, <p>, <a>, <img>, and <form>.
• At the CSS River, you learned to style the world with colors, typography, Flexbox fleets, and Grid watermills.
• In the JavaScript Mountains, you unlocked variables, conditionals, functions, event listeners, and dynamic DOM spells.
• In React Castle, you discovered components, props, reactive useState, side-effect useEffects, and client-side routing.
• Here at Macro Challenge Volcano, you welded them into complete apps, polished developer portfolios, extinguished bugs, and deployed live to the world!`,
      code: `// The Grandmaster's Creed:
const Developer = {
  knowledge: ["HTML5", "CSS3", "JavaScript ES6+", "React", "Vite", "Git", "Cloud Deploy"],
  status: "GRANDMASTER",
  readyForProduction: true,
  buildAwesomeThings: () => {
    console.log("Bringing ideas to life for the global web!");
  }
};`,
      tip: "Every master was once a beginner. The curiosity and grit that brought you to the summit of the volcano will power the rest of your engineering career.",
      cards: [
        {
          title: "Forest & River",
          icon: "🌲💧",
          description: "Structure and aesthetics: the foundational bedrock of all web interfaces.",
        },
        {
          title: "Mountain & Castle",
          icon: "⚡⚛️",
          description: "Logic and reactivity: modern state machines and component modularity.",
        },
        {
          title: "The Volcano",
          icon: "🌋🏆",
          description: "Integration, debugging, and deployment: building for real users worldwide.",
        },
      ],
    },

    // Scene 7: Interactive Quiz - Final Trial Question
    {
      type: "interactive",
      subtitle: "Grandmaster Exam — Phase 2",
      question: "Which sequence correctly illustrates the production lifecycle of a modern web application?",
      options: [
        "Deploy to production -> write code in notepad -> test in browser -> commit to git.",
        "Component architecture -> local dev with Vite (HMR) -> Git version control -> npm run build (tree-shaking/minification) -> Edge CDN hosting.",
        "Upload raw node_modules via FTP to a shared server without compiling.",
        "Download React from email and copy-paste it into an empty text file.",
      ],
      answer: 1,
      explanation: "Modern web engineering follows a disciplined pipeline: modular component development, lightning-fast local testing, Git version control, production optimization, and automated global deployment.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Forge the Aegis of Grand Mastery",
      subtitle: "The Final Coding Trial",
      instructions: `Forge the Grandmaster Aegis to seal the Volcano Overlord!

In the script:
1. Define the functional component 'GrandmasterAegis()'.
2. Use React state: 'const [realmStatus, setRealmStatus] = React.useState("Triumph");'
3. Render the victory title: '<h1 className="boss-defeated">🏆 Volcano Overlord Defeated!</h1>'.
4. Include a button that calls 'setRealmStatus("Grandmaster")'.
5. Render the component to the ReactDOM root.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #120401; color: #f97316; font-family: monospace; text-align: center; padding: 24px; }
    .aegis { background: radial-gradient(circle, #2a0b04 0%, #150502 100%); border: 3px solid #f97316; border-radius: 16px; padding: 32px; max-width: 420px; margin: 0 auto; box-shadow: 0 0 40px rgba(249,115,22,0.4); }
    .boss-defeated { color: #fde047; font-size: 22px; text-shadow: 0 0 15px #f97316; margin-bottom: 16px; }
    button { background: linear-gradient(135deg, #ea580c, #f97316); color: white; border: none; padding: 12px 24px; border-radius: 10px; font-weight: bold; cursor: pointer; font-size: 14px; box-shadow: 0 4px 15px rgba(234,88,12,0.5); }
    button:hover { transform: scale(1.05); }
    .badge { display: inline-block; margin-top: 16px; padding: 6px 14px; border-radius: 20px; background: rgba(34,197,94,0.2); color: #4ade80; border: 1px solid #22c55e; font-weight: bold; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    function GrandmasterAegis() {
      // 1. Initialize React state
      const [realmStatus, setRealmStatus] = React.useState("Triumph");

      return (
        <div className="aegis">
          {/* 2. Victory Heading */}
          <h1 className="boss-defeated">🏆 Volcano Overlord Defeated!</h1>
          <p>WebQuest Status: {realmStatus}</p>

          {/* 3. Interactive State Trigger */}
          <button onClick={() => setRealmStatus("Grandmaster Confirmed")}>
            Claim Grandmastery ✨
          </button>

          <div>
            <span className="badge">All 5 Kingdoms Conquered</span>
          </div>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<GrandmasterAegis />);
  </script>
</body>
</html>`,
      solution: `function GrandmasterAegis()`,
      hints: [
        "Declare function GrandmasterAegis() with JSX returning the victory banner.",
        "Ensure the h1 has className='boss-defeated' and contains 'Volcano Overlord Defeated!'.",
        "Render <GrandmasterAegis /> with ReactDOM.createRoot.",
      ],
      xp: 500,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "WebQuest Grandmaster!",
      subtitle: "The Ultimate Victory — All Realms Conquered!",
      mentor: "Volcano Lord",
      dialogue: `THE VOLCANO OVERLORD DISSOLVES INTO GOLDEN LIGHT!

A radiant aura washes over the five kingdoms. The ancient trees of HTML Forest stand tall and proud. The waters of CSS River shimmer in breathtaking hues. The lightning of JavaScript Mountains arcs peacefully in celebration. The towers of React Castle illuminate the sky.

You came to this world as an explorer. You leave as a WebQuest Grandmaster—a versatile, resilient, creative web developer capable of transforming imagination into living, breathing software.

Wear your crown with pride. The World Wide Web is yours to build!`,
      rewards: [
        { label: "XP Earned", value: "+500 XP" },
        { label: "Legendary Title", value: "WebQuest Grandmaster" },
        { label: "Trophy Unlocked", value: "Crown of the Five Realms" },
        { label: "Total Mastery", value: "HTML + CSS + JS + React + Deploy" },
      ],
    },
  ],
};

export default volcanoLesson5;
