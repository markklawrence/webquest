// =======================================================
// 🌋 Macro Challenge Volcano
// Lesson 2 — Portfolio (Scroll of Mastery)
// Mentor: Volcano Lord
// =======================================================

const volcanoLesson2 = {
  id: "volcano-lesson-2",
  lessonNumber: 2,
  title: "Portfolio",
  subtitle: "Scroll of Mastery",
  quest: "Scroll of Mastery",
  kingdom: "Macro Challenge Volcano",
  mentor: "Volcano Lord",
  difficulty: 5,
  xpReward: 250,
  nextLesson: "volcano-lesson-3",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter II",
      title: "The Scroll of Mastery",
      mentor: "Volcano Lord",
      image: null,
      dialogue: `Look upon the volcanic cliffs, warrior!

Ancient runes carved into the basalt commemorate champions who conquered the realm before you.

If an adventurer slays a dragon in the wilderness but tells no one, does the realm know of their glory? NO!

As a web developer, your code speaks through your Developer Portfolio—the personal website that showcases your skills, your projects, and your passion to clients, employers, and fellow creators worldwide.

Unfurl your parchment and let us design your Scroll of Mastery!`,
    },

    // Scene 2: Concept - Anatomy of a Great Portfolio
    {
      type: "lesson",
      subtitle: "The Five Sacred Sections",
      title: "Anatomy of a Modern Developer Portfolio",
      text: `A world-class developer portfolio converts visitors into admirers, clients, and hiring managers. It typically contains five essential sections:

1. Hero Section: Bold headline stating who you are, what you build, and your unique value proposition.
2. Skills Matrix: Visual tags showcasing your technical toolkit (HTML5, CSS3, JavaScript, React, Tailwind, Git).
3. Featured Projects: Rich project cards with screenshots, live demo links, GitHub source repositories, and tech tags.
4. About / Philosophy: A glimpse into your story, your engineering standards, and what excites you about software.
5. Contact / Call to Action: Seamless link to your email, GitHub, LinkedIn, or schedule a chat.`,
      code: `<!-- 1. The Hero Section -->
<header className="hero">
  <h1>Hi, I'm Alex — Frontend Architect</h1>
  <p>Crafting responsive, accessible, and gamified web experiences.</p>
  <div className="hero-actions">
    <a href="#projects" className="btn-primary">View Quests</a>
    <a href="#contact" className="btn-outline">Contact Me</a>
  </div>
</header>

<!-- 2. Project Card Component -->
function ProjectCard({ title, desc, tags, demoUrl, repoUrl }) {
  return (
    <article className="project-card">
      <h3>{title}</h3>
      <p>{desc}</p>
      <div className="tag-list">
        {tags.map(t => <span key={t} className="badge">{t}</span>)}
      </div>
      <div className="links">
        <a href={demoUrl}>Live Demo ↗</a>
        <a href={repoUrl}>Code 💻</a>
      </div>
    </article>
  );
}`,
      tip: "Quality over quantity! Showcase 3 to 4 deeply polished, fully functional projects with live working demos rather than 10 half-finished clones.",
      cards: [
        {
          title: "Hero Headline",
          icon: "🌟",
          description: "Clear, engaging value proposition within 5 seconds.",
        },
        {
          title: "Live Demos",
          icon: "🚀",
          description: "Every project card MUST have a clickable working demo.",
        },
        {
          title: "Tech Badges",
          icon: "🏷️",
          description: "Highlight technologies used to build each feature.",
        },
      ],
    },

    // Scene 3: Concept - Project Showcase Design
    {
      type: "lesson",
      subtitle: "Showcasing Impact",
      title: "Crafting High-Impact Project Cards",
      text: `When showcasing a project, don't just say what it is—explain the problem it solves and the technical challenges you overcame!

The STAR Method for Project Descriptions:
• Situation: What was the goal or premise?
• Task: What features did you need to build?
• Action: What technologies did you choose and why?
• Result: How fast, accessible, or enjoyable is the final product?`,
      code: `const PROJECTS = [
  {
    id: 1,
    title: "WebQuest Gamified Learning",
    desc: "Interactive educational realm teaching web development with real-time audio and sandbox playgrounds.",
    technologies: ["React", "Tailwind CSS", "Framer Motion", "Web Audio API"],
    liveUrl: "https://webquest.app",
    githubUrl: "https://github.com/developer/webquest",
  },
  {
    id: 2,
    title: "E-Commerce Crucible",
    desc: "Single-page responsive storefront with persistent cart state and checkout flow.",
    technologies: ["React Router", "Context API", "CSS Grid"],
    liveUrl: "https://crucible-store.app",
    githubUrl: "https://github.com/developer/crucible",
  },
];`,
      tip: "Always ensure your portfolio is completely responsive! More than 50% of recruiters first view portfolio links on mobile devices.",
      cards: [
        {
          title: "Responsive Grids",
          icon: "📱",
          description: "Flawless layout from mobile phones to 4K displays.",
        },
        {
          title: "Clean Typography",
          icon: "✍️",
          description: "High readability, comfortable line heights, and hierarchy.",
        },
        {
          title: "Source Code",
          icon: "🐙",
          description: "Link to clean, well-commented GitHub repositories.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Volcano Portfolio Lab
    {
      type: "activity",
      activityType: "volcanoPortfolioLab",
      title: "Scroll of Mastery: Portfolio Showcase Lab",
      subtitle: "Hands-on Activity",
      instructions: "Switch between 'Mastery Grid' and 'Volcanic Hero' styles. Inspect how developer portfolio cards render showcase badges for all four previous kingdoms (HTML Forest, CSS River, JS Mountains, and React Castle)!",
      mentor: "Volcano Lord",
      kingdomId: "volcano",
    },

    // Scene 5: Interactive Quiz - Portfolio Quality
    {
      type: "interactive",
      subtitle: "Scroll Inspection",
      title: "The Golden Portfolio Rule",
      question: "Which of the following makes the biggest positive impression on employers viewing a developer portfolio?",
      options: [
        "A list of 50 programming languages you heard of yesterday",
        "3-4 fully completed, polished projects with clickable live demo links and clean source code",
        "Autoplaying loud background music on page load",
        "A spinning 3D logo that takes 15 seconds to load",
      ],
      answer: 1,
      success: "Incontrovertible truth! Employers want to click and interact with working software, see clean code, and verify your craftsmanship.",
      failure: "Remember: Real, working, polished applications with live links matter far more than buzzwords or gimmicks.",
      explanation: "Having 3-4 thoroughly completed, working projects with live links demonstrates end-to-end execution, attention to detail, and practical web skills.",
    },

    // Scene 6: Personal Branding & Aesthetics
    {
      type: "lesson",
      subtitle: "The Aesthetic Edge",
      title: "Personal Branding & Visual Polish",
      text: `Your portfolio is the ultimate proof of your aesthetic design taste.

To make it feel state-of-the-art:
1. Cohesive Dark Mode: Use dark obsidian backgrounds (#0f172a, #0b1120) with vibrant accents (cyan, amber, violet).
2. Glassmorphism: Subtle backdrop-blur with 1px translucent borders.
3. Micro-Interactions: Smooth hover transitions on cards, active button states, and tasteful load animations.`,
      code: `/* Sleek Glassmorphism Card Style */
.project-card {
  background: rgba(255, 255, 255, 0.03);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 16px;
  padding: 24px;
  transition: transform 0.3s ease, border-color 0.3s ease;
}

.project-card:hover {
  transform: translateY(-4px);
  border-color: rgba(249, 115, 22, 0.6);
  box-shadow: 0 12px 30px rgba(249, 115, 22, 0.15);
}`,
      tip: "Never underestimate subtle animations: a clean hover lift on a card communicates high craft and frontend excellence!",
      cards: [
        {
          title: "Micro-Interactions",
          icon: "✨",
          description: "Subtle hover states and transitions elevate perceived quality.",
        },
        {
          title: "Color Harmony",
          icon: "🎨",
          description: "Stick to 2-3 primary accent colors across the entire page.",
        },
        {
          title: "Accessibility",
          icon: "👁️",
          description: "Ensure high contrast ratios between text and background.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Responsive Meta Tag
    {
      type: "choice",
      subtitle: "Viewport Shield",
      title: "Mobile Responsiveness Essential",
      question: "Which HTML meta tag must be included in the `<head>` of your portfolio to ensure mobile devices scale the page properly?",
      options: [
        "<meta name='mobile-web' content='yes'>",
        "<meta name='viewport' content='width=device-width, initial-scale=1.0'>",
        "<meta name='screen' content='responsive'>",
        "<meta name='zoom' content='auto'>",
      ],
      answer: 1,
      explanation: "The viewport meta tag instructs the browser how to control the page's dimensions and scaling on mobile screens.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Craft the Developer Portfolio Card",
      subtitle: "Coding Challenge",
      instructions: `Build a modern project card component!

In the script:
1. Define 'ProjectCard({ title, tech, demoUrl })'.
2. Return a container with an <h3> title, a <span className="tech-badge"> for tech, and a link to demoUrl.
3. Render a project card for 'WebQuest Kingdom App'!`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
  <style>
    body { background: #0c0806; color: #f97316; font-family: sans-serif; padding: 20px; }
    .card { background: #1c100b; border: 1px solid #f97316; border-radius: 12px; padding: 20px; max-width: 320px; margin: 0 auto; text-align: center; }
    .badge { background: rgba(249,115,22,0.2); color: #fed7aa; padding: 4px 10px; border-radius: 20px; font-size: 11px; margin: 8px 0; display: inline-block; }
    a { color: #38bdf8; text-decoration: none; font-weight: bold; display: block; margin-top: 10px; }
  </style>
</head>
<body>
  <div id="root"></div>

  <script type="text/babel">
    function ProjectCard({ title, tech, demoUrl }) {
      return (
        <div className="card">
          <h3>{title}</h3>
          <span className="badge">{tech}</span>
          <a href={demoUrl} target="_blank">Launch Quest ↗</a>
        </div>
      );
    }

    function PortfolioApp() {
      return (
        <div>
          <ProjectCard
            title="WebQuest Kingdom"
            tech="React + Vite + Tailwind"
            demoUrl="https://webquest.app"
          />
        </div>
      );
    }

    const root = ReactDOM.createRoot(document.getElementById('root'));
    root.render(<PortfolioApp />);
  </script>
</body>
</html>`,
      solution: `function ProjectCard({ title, tech, demoUrl })`,
      hints: [
        "Destructure { title, tech, demoUrl } in ProjectCard parameters.",
        "Display {title} in the <h3> and {tech} in the badge.",
        "Pass the demoUrl into the href attribute.",
      ],
      xp: 250,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Scroll of Mastery Inscribed!",
      subtitle: "Volcano — Lesson 2",
      mentor: "Volcano Lord",
      dialogue: `YOUR SCROLL OF MASTERY IS INSCRIBED IN STONE!

You now know how to package your hard-earned knowledge into a breathtaking developer portfolio that commands respect across the tech realm.

Now, sharpen your gaze. Even the grandest castles collapse if hidden flaws lurk within the masonry: It is time to extinguish bugs in the DevTools Crucible!`,
      rewards: [
        { label: "XP Earned", value: "+250 XP" },
        { label: "Title Unlocked", value: "Master Craftsman" },
        { label: "New Skill", value: "Developer Portfolio Architecture" },
      ],
    },
  ],
};

export default volcanoLesson2;
