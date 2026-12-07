// =======================================================
// 🌋 Macro Challenge Volcano
// Lesson 1 — Mini Project (Trial of Embers)
// Mentor: Volcano Lord
// =======================================================

const volcanoLesson1 = {
  id: "volcano-lesson-1",
  lessonNumber: 1,
  title: "Mini Project",
  subtitle: "Trial of Embers",
  quest: "Trial of Embers",
  kingdom: "Macro Challenge Volcano",
  mentor: "Volcano Lord",
  difficulty: 5,
  xpReward: 200,
  nextLesson: "volcano-lesson-2",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter I",
      title: "The Volcanic Crucible",
      mentor: "Volcano Lord",
      image: null,
      dialogue: `FEEL THE SCORCHING HEAT OF THE CRUCIBLE, MORTAL!

I am the Volcano Lord, guardian of the ultimate trial!

You have wandered through the leafy HTML Forest, navigated the currents of the CSS River, braved the lightning of the JS Mountains, and commanded the towers of React Castle.

Isolated knowledge is cheap. But here at the rim of the volcano, everything must fuse into molten steel!

Your first challenge is the Trial of Embers: unifying HTML structure, CSS aesthetics, and JavaScript reactivity into one cohesive mini-project.

Ignite the forge!`,
    },

    // Scene 2: Concept - The Web Trifecta Unified
    {
      type: "lesson",
      subtitle: "The Sacred Fusion",
      title: "The Web Trifecta in Harmony",
      text: `Every modern web application is a harmonious union of three core pillars:

1. HTML (The Skeleton): Semantic structure, accessible landmarks, buttons, and text content.
2. CSS (The Skin & Muscle): Typography, color palettes, responsive flexbox/grid layouts, and visual hierarchy.
3. JavaScript / React (The Brain): Event handling, state memory, reactive calculations, and DOM updates.

When building real projects, architecture matters: separation of concerns ensures your codebase remains maintainable as features expand.`,
      code: `<!-- 1. Semantic HTML Structure -->
<div class="forge-card">
  <h2 class="forge-title">🌋 Magma Crucible</h2>
  <div class="ember-meter">
    <div id="heatBar" class="heat-fill"></div>
  </div>
  <button id="stokeBtn" class="forge-btn">Stoke the Fire</button>
</div>

/* 2. Sleek CSS Aesthetics */
.forge-card {
  background: #1f0a03;
  border: 2px solid #f97316;
  border-radius: 16px;
  padding: 24px;
}

// 3. Dynamic JavaScript Reactivity
const stokeBtn = document.getElementById('stokeBtn');
const heatBar = document.getElementById('heatBar');
let heat = 20;

stokeBtn.addEventListener('click', () => {
  heat = Math.min(100, heat + 15);
  heatBar.style.width = heat + '%';
});`,
      tip: "Before writing any code for a project, sketch the component hierarchy and plan out your state data model first!",
      cards: [
        {
          title: "Semantic Skeleton",
          icon: "🦴",
          description: "Clean HTML elements providing clear document hierarchy.",
        },
        {
          title: "Visual Palette",
          icon: "🎨",
          description: "Cohesive CSS tokens, padding, shadows, and transitions.",
        },
        {
          title: "Reactive Core",
          icon: "⚡",
          description: "Interactive event listeners and state synchronization.",
        },
      ],
    },

    // Scene 3: Concept - Project Architecture
    {
      type: "lesson",
      subtitle: "Forge Architecture",
      title: "Modern Project File Organization",
      text: `Professional projects do not dump thousands of lines of code into a single file. They follow modular directory conventions:

• src/components/: Reusable UI components (buttons, cards, badges, modals).
• src/data/: Static data, mock APIs, and config constants.
• src/utils/: Helper functions, math calculations, and audio synthesizers.
• src/styles/: Global design tokens, themes, and CSS resets.

This structure allows developers to locate files instantly and work across teams without merge conflicts.`,
      code: `my-webquest-app/
├── public/              # Static assets (images, fonts, sounds)
├── src/
│   ├── components/      # UI building blocks
│   │   ├── ForgeCard.jsx
│   │   └── HeatMeter.jsx
│   ├── data/            # Game and lesson data
│   ├── utils/           # Helper libraries
│   ├── App.jsx          # Root application component
│   ├── main.jsx         # Entry point mounting to DOM
│   └── index.css        # Global CSS design tokens
├── package.json         # Dependencies & scripts
└── vite.config.js       # Bundler configuration`,
      tip: "Keeping components small and giving each its own file makes debugging 10x faster when tracking down UI errors!",
      cards: [
        {
          title: "Single Responsibility",
          icon: "🎯",
          description: "Each component or module handles one specific task.",
        },
        {
          title: "Modularity",
          icon: "📦",
          description: "Import only the pieces you need using ES modules.",
        },
        {
          title: "Clean Entry Point",
          icon: "🚪",
          description: "main.jsx cleanly mounts App.jsx into the index.html root.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Volcano Mini Project Lab
    {
      type: "activity",
      activityType: "volcanoMiniProjectLab",
      title: "Trial of Embers: Integrated Forge Lab",
      subtitle: "Hands-on Activity",
      instructions: "Toggle between the 'Magma' and 'Obsidian' themes. Observe how HTML layout, CSS visual theme tokens, and live JavaScript reactivity synchronize seamlessly in the volcanic forge!",
      mentor: "Volcano Lord",
      kingdomId: "volcano",
    },

    // Scene 5: Interactive Quiz - Project Architecture
    {
      type: "interactive",
      subtitle: "Crucible Exam",
      title: "The Pillar of Structure",
      question: "Which of the three web pillars is responsible for handling user click events and dynamically updating the DOM in response?",
      options: [
        "HTML (HyperText Markup Language)",
        "CSS (Cascading Style Sheets)",
        "JavaScript / React",
        "SVG (Scalable Vector Graphics)",
      ],
      answer: 2,
      success: "Blazing accuracy! JavaScript and React provide the logic, event listeners, and dynamic behavior of modern web applications.",
      failure: "Review the three pillars: HTML provides structure, CSS provides appearance, and JavaScript provides logic and reactivity.",
      explanation: "While HTML structures the page and CSS styles it, JavaScript is the programming language that listens for user interaction and mutates data in memory.",
    },

    // Scene 6: State and UI Synchronization
    {
      type: "lesson",
      subtitle: "State Drives UI",
      title: "The Golden Rule: State Drives UI",
      text: `In traditional code, you might write code that manually pushes pixels around. In modern frontend engineering:

UI = f(State)
(The User Interface is a pure reflection of application state!)

When building interactive projects:
1. Identify the minimal necessary state (e.g., currentHeat, isRunning).
2. Render the UI purely derived from that state.
3. When user interacts, update the state, and let the framework update the screen!`,
      code: `function VolcanicForge() {
  const [heat, setHeat] = React.useState(25);

  // Derived state: calculate color based on heat!
  const isOverheating = heat > 85;
  const statusColor = isOverheating ? "crimson" : "orange";

  return (
    <div style={{ borderColor: statusColor }}>
      <h3>Current Temperature: {heat}°C</h3>
      {isOverheating && <p className="alert">⚠️ CRUCIBLE OVERHEATING!</p>}
      <button onClick={() => setHeat(prev => Math.min(100, prev + 10))}>
        Heat Forge (+10)
      </button>
    </div>
  );
}`,
      tip: "Don't store values in state if they can be calculated directly from existing state or props! Derived values save memory and prevent synchronization bugs.",
      cards: [
        {
          title: "UI = f(State)",
          icon: "📐",
          description: "Interface is a direct mathematical projection of state.",
        },
        {
          title: "Derived State",
          icon: "🧮",
          description: "Compute alerts and totals on the fly during render.",
        },
        {
          title: "Predictability",
          icon: "🛡️",
          description: "Given the same state, the component will always render identically.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Single Source of Truth
    {
      type: "choice",
      subtitle: "Forge Doctrine",
      title: "Single Source of Truth",
      question: "Why should you avoid storing duplicate or redundant values in separate state variables?",
      options: [
        "React will run out of hard drive space",
        "Duplicate state leads to synchronization bugs where one variable updates but the other remains stale",
        "Browsers only allow three state variables per page",
        "CSS cannot read multiple states",
      ],
      answer: 1,
      explanation: "Maintaining a Single Source of Truth prevents state desynchronization bugs where parts of your UI show contradictory information.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Forge the Ember Crucible Mini-App",
      subtitle: "Coding Challenge",
      instructions: `Assemble an all-in-one interactive project!

In the script:
1. Initialize a state counter: 'const [embers, setEmbers] = React.useState(0);'
2. Create an onClick handler on the button that increments embers.
3. If embers >= 5, conditionally render '<p className="glowing">🔥 Forge Activated!</p>'.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #120401; color: #f97316; font-family: monospace; text-align: center; padding: 20px; }
    .forge { background: #260c04; border: 2px solid #f97316; border-radius: 12px; padding: 24px; max-width: 340px; margin: 0 auto; }
    button { background: #ea580c; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; }
    button:hover { background: #c2410c; }
    .glowing { color: #fde047; font-weight: bold; text-shadow: 0 0 10px #f97316; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    function EmberForge() {
      const [embers, setEmbers] = React.useState(0);

      return (
        <div className="forge">
          <h2>🌋 Crucible of Embers</h2>
          <p>Embers Gathered: {embers}</p>
          <button onClick={() => setEmbers(embers + 1)}>
            Gather Ember (+1)
          </button>
          {embers >= 5 && <p className="glowing">🔥 Forge Activated!</p>}
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<EmberForge />);
  </script>
</body>
</html>`,
      solution: `const [embers, setEmbers] = React.useState(0)`,
      hints: [
        "Initialize state with React.useState(0).",
        "Increment with onClick={() => setEmbers(embers + 1)}.",
        "Conditionally display the message using embers >= 5 && <p>...",
      ],
      xp: 200,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Trial of Embers Conquered!",
      subtitle: "Volcano — Lesson 1",
      mentor: "Volcano Lord",
      dialogue: `WELL FORGED, WARRIOR!

You have proven that you can unify the web trifecta into a cohesive, breathing project. HTML, CSS, and React flow together through your veins like liquid magma!

Next, we shall weave your creations into an eternal monument: The Developer Portfolio!`,
      rewards: [
        { label: "XP Earned", value: "+200 XP" },
        { label: "Title Unlocked", value: "Ember Smith" },
        { label: "New Skill", value: "Unified Full-Stack Architecture" },
      ],
    },
  ],
};

export default volcanoLesson1;
