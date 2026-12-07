// =======================================================
// ⚛️ React Castle
// Lesson 2 — Props (Royal Messages)
// Mentor: Reactor Rex
// =======================================================

const reactLesson2 = {
  id: "react-lesson-2",
  lessonNumber: 2,
  title: "Props",
  subtitle: "Royal Messages",
  quest: "Royal Messages",
  kingdom: "React Castle",
  mentor: "Reactor Rex",
  difficulty: 4,
  xpReward: 150,
  nextLesson: "react-lesson-3",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter II",
      title: "Messengers of the Citadel",
      mentor: "Reactor Rex",
      image: null,
      dialogue: `Look upon the grand towers of our castle, architect!

In our previous quest, you forged standalone components. But what if we want ten knight cards, each with a different name, title, and armor level?

We do not write ten duplicate components! Instead, we send Royal Messages known as "Props" (short for Properties).

Props allow parent components to pass data down to child components, making components dynamic and customizable while keeping them completely DRY (Don't Repeat Yourself).

Unfurl the scrolls and let us master the art of Props!`,
    },

    // Scene 2: Concept - What are Props?
    {
      type: "lesson",
      subtitle: "The Unidirectional Stream",
      title: "What are Props & How Do They Work?",
      text: `In React, Props are the arguments you pass into a component function, just like arguments in normal JavaScript functions!

Props follow a strict rule called One-Way (Unidirectional) Data Flow:
• Data always flows DOWN from parent components to child components.
• Props are Read-Only (Immutable). A child component must NEVER modify the props it receives!

You pass props to a component just like HTML attributes:`,
      code: `// 1. Child Component receives 'props' object
function KnightBadge(props) {
  return (
    <div className="badge">
      <h3>{props.name}</h3>
      <p>Title: {props.title}</p>
      <p>Level: {props.level}</p>
    </div>
  );
}

// 2. Parent passes props down as attributes!
function ThroneRoom() {
  return (
    <div>
      <KnightBadge name="Sir Galahad" title="Pureheart" level={50} />
      <KnightBadge name="Lady Brienne" title="Shield Maiden" level={65} />
    </div>
  );
}`,
      tip: "When passing strings, use quotes (title='Knight'). When passing numbers, booleans, arrays, or JS variables, wrap them in curly braces (level={50}, isLeader={true})!",
      cards: [
        {
          title: "One-Way Flow",
          icon: "🌊",
          description: "Data flows downwards from parent to child components.",
        },
        {
          title: "Read-Only",
          icon: "🔒",
          description: "Components are pure functions; never mutate incoming props.",
        },
        {
          title: "Dynamic UI",
          icon: "🎭",
          description: "A single component template renders infinite custom variations.",
        },
      ],
    },

    // Scene 3: Concept - Destructuring Props
    {
      type: "lesson",
      subtitle: "Clean Arcane Syntax",
      title: "Object Destructuring for Clean Props",
      text: `In modern React codebases, typing 'props.name', 'props.title', and 'props.level' over and over is clunky.

Instead, modern developers use JavaScript Object Destructuring right inside the function signature!

You extract the specific prop keys you care about directly between curly braces:`,
      code: `// Before: Clunky props parameter
function Card(props) {
  return <h2>{props.title}</h2>;
}

// After: Clean Destructuring!
function Card({ title, role, power = 100 }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <span className="role">{role}</span>
      <span className="power">Power: {power}</span>
    </div>
  );
}`,
      tip: "You can also assign Default Values directly during destructuring (e.g. { power = 100 }). If the parent forgets to provide that prop, the fallback is used seamlessly!",
      cards: [
        {
          title: "Destructuring",
          icon: "✂️",
          description: "Unpack { name, role } directly in function arguments.",
        },
        {
          title: "Default Props",
          icon: "🛡️",
          description: "Provide fallback values if parent omits an attribute.",
        },
        {
          title: "children Prop",
          icon: "👶",
          description: "Special prop representing nested content passed inside <Card>...</Card>.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - React Props Lab
    {
      type: "activity",
      activityType: "reactPropsLab",
      title: "Royal Messages: Props Dispatcher",
      subtitle: "Hands-on Activity",
      instructions: "Type custom strings into the 'Pass title prop' and 'Pass role prop' inputs. Observe how the live HeroCard child component dynamically receives and renders the incoming props in real time!",
      mentor: "Reactor Rex",
      kingdomId: "react",
    },

    // Scene 5: Interactive Quiz - Props Immutability
    {
      type: "interactive",
      subtitle: "Citadel Law",
      title: "The Golden Rule of Props",
      question: "Can a child component change or reassign the props it receives from its parent (e.g. props.level = 99)?",
      options: [
        "Yes, any component is free to mutate its props directly",
        "No, props are strictly read-only and immutable",
        "Only if the prop is a number, not a string",
        "Yes, but only inside a constructor function",
      ],
      answer: 1,
      success: "Correct! In React, components must act as pure functions with respect to their props. Props cannot be modified by the child.",
      failure: "Remember: Props are strictly read-only (immutable). If data needs to change, we use State instead!",
      explanation: "Props are immutable and represent data owned by the parent. If a child needs to modify data over time, it should use React State, not mutate props.",
    },

    // Scene 6: The Special 'children' Prop
    {
      type: "lesson",
      subtitle: "Wrapper Components",
      title: "The Royal 'children' Prop",
      text: `Sometimes you want to create a container or wrapper component—like a modal, layout box, or ornate card—that can wrap arbitrary JSX elements inside it.

React provides a magical built-in prop called 'children':`,
      code: `// A reusable wrapper card
function CastlePanel({ title, children }) {
  return (
    <div className="castle-panel">
      <h3 className="panel-header">{title}</h3>
      <div className="panel-body">
        {/* Whatever was placed inside the tags renders here! */}
        {children}
      </div>
    </div>
  );
}

// Usage in Parent:
function Armory() {
  return (
    <CastlePanel title="Vault Weapons">
      <p>⚔️ Excalibur (Level 99)</p>
      <button>Equip Blade</button>
    </CastlePanel>
  );
}`,
      tip: "The 'children' prop makes components incredible for layout composition. You can wrap buttons, text, images, or other components seamlessly inside a shared container!",
      cards: [
        {
          title: "Opening & Closing",
          icon: "👐",
          description: "Place JSX between <Panel>...</Panel> tags.",
        },
        {
          title: "Arbitrary Content",
          icon: "🎨",
          description: "children can hold text, HTML, or other components.",
        },
        {
          title: "Layout Wrappers",
          icon: "🏛️",
          description: "Perfect for cards, modals, navbars, and grid containers.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Passing JS expressions
    {
      type: "choice",
      subtitle: "Type Precision",
      title: "Passing Non-String Props",
      question: "How do you pass a numeric value (e.g., 42) or a boolean (true) as a prop in JSX?",
      options: [
        "In quotation marks: level=\"42\"",
        "Inside curly braces: level={42} and isActive={true}",
        "Inside parenthesis: level=(42)",
        "With a dollar sign: level=$42",
      ],
      answer: 1,
      explanation: "Non-string JavaScript values (numbers, booleans, arrays, objects) must be passed within curly braces { } in JSX.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Dispatch Hero Props to the Royal Roster",
      subtitle: "Coding Challenge",
      instructions: `Pass props to a reusable child component!

In the script:
1. Define a functional component 'HeroItem({ name, classType })'.
2. Return '<li className="hero-row"><strong>{name}</strong> - {classType}</li>'.
3. In the parent component, render two '<HeroItem />' tags with props:
   - name="Arthur", classType="Paladin"
   - name="Merlin", classType="Archmage"`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #071528; color: #60a5fa; font-family: sans-serif; padding: 20px; }
    .roster { background: #0f2744; border: 2px solid #60a5fa; border-radius: 12px; padding: 20px; max-width: 360px; margin: 0 auto; }
    ul { list-style: none; padding: 0; }
    .hero-row { padding: 8px 12px; border-bottom: 1px solid rgba(255,255,255,0.1); }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    // 1. Child component with destructured props
    function HeroItem({ name, classType }) {
      return (
        <li className="hero-row">
          <strong>{name}</strong> - {classType}
        </li>
      );
    }

    // 2. Parent component rendering HeroItem instances with props
    function RoyalRoster() {
      return (
        <div className="roster">
          <h2>🏰 Castle Roster</h2>
          <ul>
            <HeroItem name="Arthur" classType="Paladin" />
            <HeroItem name="Merlin" classType="Archmage" />
          </ul>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<RoyalRoster />);
  </script>
</body>
</html>`,
      solution: `function HeroItem({ name, classType })`,
      hints: [
        "Destructure { name, classType } in HeroItem's parameter list.",
        "Pass props using name='Arthur' and classType='Paladin'.",
        "Render the components inside the <ul> tag of the parent.",
      ],
      xp: 150,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Royal Messages Mastered!",
      subtitle: "React Castle — Lesson 2",
      mentor: "Reactor Rex",
      dialogue: `Outstanding, messenger!

Your components are no longer solitary islands—they communicate through flowing streams of props. With destructuring and the children prop, you can create dynamic, reusable UI systems with absolute elegance.

Now, prepare yourself for the true sorcery of React: State and Reactivity!`,
      rewards: [
        { label: "XP Earned", value: "+150 XP" },
        { label: "Title Unlocked", value: "Messenger of the Citadel" },
        { label: "New Skill", value: "React Props & Destructuring" },
      ],
    },
  ],
};

export default reactLesson2;
