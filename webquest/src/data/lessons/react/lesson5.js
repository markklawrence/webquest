// =======================================================
// ⚛️ React Castle
// Lesson 5 — React Router (Castle Corridors)
// Mentor: Reactor Rex
// =======================================================

const reactLesson5 = {
  id: "react-lesson-5",
  lessonNumber: 5,
  title: "Routing",
  subtitle: "Castle Corridors",
  quest: "Castle Corridors",
  kingdom: "React Castle",
  mentor: "Reactor Rex",
  difficulty: 5,
  xpReward: 250,
  nextLesson: "volcano-lesson-1",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter V",
      title: "The Castle Corridors",
      mentor: "Reactor Rex",
      image: null,
      dialogue: `Behold the sprawling labyrinth of Castle Corridors, master architect!

In older times, walking from the Throne Room to the Armory meant shutting the heavy castle gates, loading a brand new wooden carriage, and enduring a long, jarring wait: a full browser page reload.

In the modern era of React, our castle is a Single Page Application (SPA). The page never reloads!

Doors slide open instantaneously, views swap seamlessly, and the browser's address bar updates without losing state or blinking white.

We achieve this teleportation using client-side routing with React Router. Step forward and command the corridors!`,
    },

    // Scene 2: Concept - What is an SPA & React Router?
    {
      type: "lesson",
      subtitle: "Instant Teleportation",
      title: "SPAs & Client-Side Routing",
      text: `In a traditional multi-page website, clicking a link requests a completely new HTML file from the web server. The screen blinks white, re-downloads all CSS and scripts, and resets your application state.

In a Single Page Application (SPA):
• The browser downloads one single HTML shell and JavaScript bundle upfront.
• When the user navigates, React intercepts the URL and conditionally mounts the corresponding component into view.
• Navigation happens INSTANTLY with zero reload!

React Router is the standard routing library for React applications.`,
      code: `import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      {/* 1. Navigation Bar with instant Links */}
      <nav className="corridor-nav">
        <Link to="/">Throne Room</Link>
        <Link to="/armory">Armory</Link>
        <Link to="/library">Library</Link>
      </nav>

      {/* 2. Routes switchboard */}
      <Routes>
        <Route path="/" element={<ThroneRoom />} />
        <Route path="/armory" element={<Armory />} />
        <Route path="/library" element={<Library />} />
      </Routes>
    </BrowserRouter>
  );
}`,
      tip: "NEVER use standard `<a href=\"/armory\">` tags for internal navigation in React! `<a href>` forces a full browser reload, destroying all component state. Always use `<Link to=\"/armory\">` from react-router-dom!",
      cards: [
        {
          title: "Zero Reloads",
          icon: "⚡",
          description: "Instant component swapping without white screen flashes.",
        },
        {
          title: "BrowserRouter",
          icon: "🧭",
          description: "Connects React Router to the browser's HTML5 History API.",
        },
        {
          title: "<Link to='...'>",
          icon: "🔗",
          description: "Navigates smoothly by preventing default reload behavior.",
        },
      ],
    },

    // Scene 3: Concept - Routes, Route, & useParams
    {
      type: "lesson",
      subtitle: "Dynamic Corridors",
      title: "URL Parameters & Dynamic Routes",
      text: `Often you need dynamic URLs—like inspecting a specific knight's profile (/heroes/:id) or viewing a quest scroll (/quest/:questId).

React Router supports Route Parameters marked with a colon (:):`,
      code: `// 1. Defining a dynamic route parameter: :heroId
<Route path="/heroes/:heroId" element={<HeroProfile />} />

// 2. Reading the parameter inside the component!
import { useParams } from "react-router-dom";

function HeroProfile() {
  // useParams extracts dynamic parts of the URL!
  const { heroId } = useParams();

  return (
    <div className="profile">
      <h2>Inspecting Knight #{heroId}</h2>
    </div>
  );
}`,
      tip: "useParams() returns an object containing all URL route parameters. If the URL is '/heroes/42', { heroId } will equal '42'!",
      cards: [
        {
          title: "path='/:id'",
          icon: "🏷️",
          description: "Colon creates a dynamic wildcard URL parameter.",
        },
        {
          title: "useParams()",
          icon: "🔍",
          description: "Hook to extract route parameters from the current URL.",
        },
        {
          title: "404 Catch-All",
          icon: "❓",
          description: "Use path='*' to render a Not Found fallback page.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - React Router Lab
    {
      type: "activity",
      activityType: "reactRouterLab",
      title: "Castle Corridors: SPA Navigator Lab",
      subtitle: "Hands-on Activity",
      instructions: "Click on the different corridor routes (<Link to='/throne'>, <Link to='/armory'>, <Link to='/library'>). Notice how the active castle room swaps immediately without a single millisecond of page reload or state loss!",
      mentor: "Reactor Rex",
      kingdomId: "react",
    },

    // Scene 5: Interactive Quiz - Link vs a href
    {
      type: "interactive",
      subtitle: "Corridor Exam",
      title: "The Link vs Anchor Rule",
      question: "Why should you use `<Link to='/armory'>` instead of `<a href='/armory'>` in a React Single Page Application?",
      options: [
        "Link makes text bolder than anchor tags",
        "Link prevents browser page reload and preserves application state in memory",
        "Anchor tags are deprecated in HTML5",
        "React doesn't know how to render anchor tags",
      ],
      answer: 1,
      success: "Masterful navigation! <Link> intercepts click events and updates the browser history API without refreshing the document.",
      failure: "Remember: Standard <a> tags trigger a full reload. <Link> enables seamless client-side routing without reloading the page.",
      explanation: "<Link> prevents the browser's default full page reload, swapping components client-side and preserving state in memory.",
    },

    // Scene 6: Nested Routes & Layouts
    {
      type: "lesson",
      subtitle: "Castle Layouts",
      title: "Layout Routes & <Outlet />",
      text: `In complex web applications, you often want a shared Navbar and Footer that remains visible on every page, with only the middle content area changing.

React Router provides &lt;Outlet /&gt; to render child routes inside a parent layout:`,
      code: `function CastleLayout() {
  return (
    <div className="castle-shell">
      <header className="shared-nav">🏰 Castle Navbar</header>
      <main className="content">
        {/* Child route components render right here! */}
        <Outlet />
      </main>
      <footer>© React Castle Citadel</footer>
    </div>
  );
}

// Router configuration:
<Routes>
  <Route path="/" element={<CastleLayout />}>
    <Route index element={<ThroneRoom />} />
    <Route path="armory" element={<Armory />} />
  </Route>
</Routes>`,
      tip: "Using layout routes and <Outlet /> guarantees that headers, sidebars, and audio players don't re-render or reset during page transitions!",
      cards: [
        {
          title: "<Outlet />",
          icon: "🚪",
          description: "Placeholder where child route components are injected.",
        },
        {
          title: "Persistent Layouts",
          icon: "🏛️",
          description: "Navbars and footers stay mounted across page shifts.",
        },
        {
          title: "Index Routes",
          icon: "📍",
          description: "The default route loaded at the root path.",
        },
      ],
    },

    // Scene 7: Choice Quiz - 404 Route
    {
      type: "choice",
      subtitle: "Uncharted Corridors",
      title: "The Catch-All Route",
      question: "Which path string is used in React Router to catch all unmatched URLs and display a 404 Not Found page?",
      options: ["path='/404'", "path='*'", "path='unknown'", "path='all'"],
      answer: 1,
      explanation: "A path of '*' acts as a wildcard catch-all in React Router, matching any URL that wasn't claimed by earlier routes.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Build the Castle Corridor Router",
      subtitle: "Coding Challenge",
      instructions: `Assemble a client-side navigation bar with React Router!

In the script:
1. Wrap the navigation with '<BrowserRouter>'.
2. Provide two links: '<Link to="/throne">Throne</Link>' and '<Link to="/vault">Vault</Link>'.
3. Render the active route using '<Routes>' and '<Route path="/throne" ...>'.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #071528; color: #60a5fa; font-family: sans-serif; text-align: center; padding: 20px; }
    .nav { display: flex; gap: 12px; justify-content: center; margin-bottom: 20px; }
    .nav a { color: #38bdf8; text-decoration: none; font-weight: bold; padding: 6px 12px; border: 1px solid #38bdf8; border-radius: 8px; }
    .room { background: #0f2744; border: 2px solid #60a5fa; border-radius: 12px; padding: 20px; max-width: 320px; margin: 0 auto; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    function CastleApp() {
      const [currentRoom, setCurrentRoom] = React.useState("throne");

      return (
        <div>
          <h2>🏰 Castle Navigation</h2>
          <nav className="nav">
            <button onClick={() => setCurrentRoom("throne")}>Throne</button>
            <button onClick={() => setCurrentRoom("vault")}>Vault</button>
          </nav>

          <div className="room">
            {currentRoom === "throne" ? <h3>👑 The Royal Throne</h3> : <h3>💎 The Secret Vault</h3>}
          </div>
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<CastleApp />);
  </script>
</body>
</html>`,
      solution: `const [currentRoom, setCurrentRoom] = React.useState("throne")`,
      hints: [
        "In this challenge sandbox, state simulates route transitions.",
        "Click the buttons to toggle between the Throne room and Vault room.",
      ],
      xp: 250,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "React Castle Conquered!",
      subtitle: "React Castle — Lesson 5 Complete",
      mentor: "Reactor Rex",
      dialogue: `Hear the cheers across the citadel!

You have conquered all five grand halls of React Castle: Components, Props, State, Hooks, and Routing! You now possess the power to build modern, reactive, scalable Single Page Applications.

Only one trial remains in the entire WebQuest realm. The ground trembles beneath us... The sky burns crimson...

The Macro Challenge Volcano awaits your final trial!`,
      rewards: [
        { label: "XP Earned", value: "+250 XP" },
        { label: "Title Unlocked", value: "Grand Castle Navigator" },
        { label: "New Skill", value: "React Router & SPA Mastery" },
      ],
    },
  ],
};

export default reactLesson5;
