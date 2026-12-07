// =======================================================
// ⚛️ React Castle
// Lesson 1 — Components (The Grand Hall)
// Mentor: Reactor Rex
// =======================================================

const reactLesson1 = {
  id: "react-lesson-1",
  lessonNumber: 1,
  title: "Components",
  subtitle: "The Grand Hall",
  quest: "The Grand Hall",
  kingdom: "React Castle",
  mentor: "Reactor Rex",
  difficulty: 4,
  xpReward: 120,
  nextLesson: "react-lesson-2",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter I",
      title: "The Citadel of Components",
      mentor: "Reactor Rex",
      image: null,
      dialogue: `Greetings, architect! Welcome to the soaring towers of React Castle!

I am Reactor Rex, Chief Architect of this digital fortress.

In the JavaScript Mountains, you wrote imperative commands step by step. But here in the Castle, we build entire worlds out of modular, reusable, self-contained bricks: Components!

Instead of writing repetitive HTML by hand, React lets you forge custom tags—like <HeroCard />, <CastleGate />, and <InventorySlot />—that bundle structure, style, and logic together.

Step into the Grand Hall and let us forge your very first React component!`,
    },

    // Scene 2: Concept - What is React & Components?
    {
      type: "lesson",
      subtitle: "The Component Paradigm",
      title: "What is React & Why Components?",
      text: `React is a declarative JavaScript library for building modern user interfaces created by Meta.

In traditional web development, a webpage is one giant static HTML document. Whenever data changes, you manually hunt down elements using document.querySelector and edit them.

In React, the entire UI is broken down into small, isolated, reusable functions called Components. You declare WHAT your UI should look like based on data, and React automatically updates the browser efficiently using the Virtual DOM.`,
      code: `// A React Component is just a JavaScript function that returns JSX!
function CastleBanner() {
  return (
    <header className="banner">
      <h1>🏰 React Citadel</h1>
      <p>Fortress of Modern Web Apps</p>
    </header>
  );
}

// In React, you use it just like a custom HTML tag:
// <CastleBanner />`,
      tip: "Component names MUST start with a Capital letter (e.g., CastleBanner, not castleBanner)! Capital letters tell React it's a custom component, while lowercase names (like <div> or <p>) are native HTML tags.",
      cards: [
        {
          title: "Reusable",
          icon: "🧱",
          description: "Write once, use anywhere across your application.",
        },
        {
          title: "Declarative",
          icon: "📜",
          description: "Describe what the UI looks like; React handles the DOM.",
        },
        {
          title: "Virtual DOM",
          icon: "⚡",
          description: "Lightning-fast in-memory representation of UI changes.",
        },
      ],
    },

    // Scene 3: Concept - What is JSX?
    {
      type: "lesson",
      subtitle: "The Royal Script",
      title: "JSX: JavaScript + XML Syntax",
      text: `Notice how our component returned what looks like HTML directly inside JavaScript? That syntax is called JSX (JavaScript XML).

JSX lets you write HTML structure with the full power of JavaScript logic. Under the hood, bundlers like Vite transform JSX into React.createElement() calls.

Key JSX Rules:
1. Return a single parent element (or use a Fragment <> ... </>).
2. Use className instead of class (because 'class' is a reserved JS word).
3. Embed any JavaScript variable or expression using curly braces { }.
4. Self-close empty tags like <img /> and <input />.`,
      code: `function WelcomeHero() {
  const heroName = "Lancelot";
  const level = 42;

  return (
    <div className="hero-badge">
      <h2>Hail, {heroName}!</h2>
      <p>Power Level: {level * 10}</p>
      {/* Self-closing tag */}
      <img src="/crest.png" alt="Royal Crest" />
    </div>
  );
}`,
      tip: "Remember: Whenever you want to run JavaScript inside your JSX markup, wrap it in curly braces { }! It's your portal into JavaScript land.",
      cards: [
        {
          title: "Curly Braces { }",
          icon: "✨",
          description: "Inject JS variables, math, and ternary checks into markup.",
        },
        {
          title: "className",
          icon: "🏷️",
          description: "Used instead of 'class' to apply CSS styles in JSX.",
        },
        {
          title: "Fragments <>",
          icon: "📦",
          description: "Wrap multiple sibling tags without adding extra <div>s to the DOM.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - React Component Lab
    {
      type: "activity",
      activityType: "reactComponentLab",
      title: "The Grand Hall: Component Architect Lab",
      subtitle: "Hands-on Activity",
      instructions: "Switch between different React components (<HeroCard />, <CastleGate />, <ThroneBadge />) and observe how modular JSX functions render directly into the React Virtual DOM stage!",
      mentor: "Reactor Rex",
      kingdomId: "react",
    },

    // Scene 5: Interactive Quiz - JSX rules
    {
      type: "interactive",
      subtitle: "Architect's Exam",
      title: "The JSX Naming Rule",
      question: "Why must React component names always start with a Capital letter (e.g. <ThroneRoom />)?",
      options: [
        "It looks more royal and impressive in the codebase",
        "React distinguishes custom components from native HTML tags (like <div>) by capitalization",
        "JavaScript variables can only begin with capital letters",
        "It is required by the CSS specification",
      ],
      answer: 1,
      success: "Architectural perfection! Capitalization tells React that this is a custom functional component, not a standard HTML element.",
      failure: "Review the rule: Lowercase names (like <div>, <p>) are reserved for standard HTML tags.",
      explanation: "React treats components starting with lowercase letters as standard DOM tags. Custom components must start with an uppercase letter.",
    },

    // Scene 6: Component Composition
    {
      type: "lesson",
      subtitle: "Castle Assembly",
      title: "Component Composition",
      text: `The true superpower of React is Composition: assembling large applications out of smaller, specialized components.

Instead of writing a thousand lines of monolithic HTML, you compose your UI like building blocks:`,
      code: `function Avatar() {
  return <span className="avatar">🛡️</span>;
}

function HeroDetails() {
  return <span className="name">Sir Arthur (Knight)</span>;
}

// Composed together into a Card!
function HeroCard() {
  return (
    <div className="card">
      <Avatar />
      <HeroDetails />
    </div>
  );
}`,
      tip: "Keep components small and focused on a single responsibility. When a component grows beyond ~100 lines, split it into smaller children!",
      cards: [
        {
          title: "Modularity",
          icon: "🧩",
          description: "Each component owns its own markup and logic.",
        },
        {
          title: "Maintainability",
          icon: "🛠️",
          description: "Fix a bug in one component and it updates everywhere.",
        },
        {
          title: "Hierarchy",
          icon: "👑",
          description: "Tree structure from Root <App /> down to leaf buttons.",
        },
      ],
    },

    // Scene 7: Choice Quiz - JSX attribute
    {
      type: "choice",
      subtitle: "Syntax Shield",
      title: "CSS Class in JSX",
      question: "Which attribute must be used in JSX to assign a CSS class to an element?",
      options: ["class='hero'", "className='hero'", "styleClass='hero'", "css='hero'"],
      answer: 1,
      explanation: "In JSX, use 'className' instead of 'class' because 'class' is a reserved keyword in JavaScript for defining ES6 classes.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Forge the Royal React Castle Badge",
      subtitle: "Coding Challenge",
      instructions: `Forge your first functional component in JSX!

In the script:
1. Define a function named 'RoyalBadge()'.
2. Return a JSX template containing:
   '<div className="badge"><h2>🏰 Castle of React</h2><p>Realm of Rex</p></div>'
3. Render it to the root container using ReactDOM!`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #071528; color: #60a5fa; font-family: sans-serif; text-align: center; padding: 20px; }
    .badge { background: #0f2744; border: 2px solid #60a5fa; border-radius: 12px; padding: 20px; max-width: 320px; margin: 0 auto; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    // 1. Forge the RoyalBadge functional component
    function RoyalBadge() {
      return (
        <div className="badge">
          <h2>🏰 Castle of React</h2>
          <p>Realm of Rex</p>
        </div>
      );
    }

    // Render component to DOM root
    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<RoyalBadge />);
  </script>
</body>
</html>`,
      solution: `function RoyalBadge()`,
      hints: [
        "A functional component is defined as function ComponentName() { return <JSX />; }",
        "Always begin component names with an uppercase letter: RoyalBadge.",
        "Use className='badge' rather than class='badge'.",
      ],
      xp: 120,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Royal Component Forged!",
      subtitle: "React Castle — Lesson 1",
      mentor: "Reactor Rex",
      dialogue: `Magnificent work, fledgling architect!

You have laid the cornerstone of React Castle. You understand that modern web applications are not monolithic scrolls, but modular castles constructed from reusable components and declarative JSX.

Next, we shall learn how components communicate with one another across the ramparts: Props!`,
      rewards: [
        { label: "XP Earned", value: "+120 XP" },
        { label: "Title Unlocked", value: "Component Apprentice" },
        { label: "New Skill", value: "Functional Components & JSX" },
      ],
    },
  ],
};

export default reactLesson1;
