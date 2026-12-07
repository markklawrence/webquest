// =======================================================
// 🌋 Macro Challenge Volcano
// Lesson 4 — Deployment (Summit of the World)
// Mentor: Volcano Lord
// =======================================================

const volcanoLesson4 = {
  id: "volcano-lesson-4",
  lessonNumber: 4,
  title: "Deployment",
  subtitle: "Summit of the World",
  quest: "Summit of the World",
  kingdom: "Macro Challenge Volcano",
  mentor: "Volcano Lord",
  difficulty: 5,
  xpReward: 300,
  nextLesson: "volcano-lesson-5",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter IV",
      title: "The Summit of the World",
      mentor: "Volcano Lord",
      image: null,
      dialogue: `WE STAND UPON THE HIGHEST RIDGE OF THE VOLCANO!

Look out across the horizon. As far as the eye can see, billions of devices—smartphones, laptops, tablets, and smart televisions—connect across global fiber-optic cables: The World Wide Web!

Up until now, your code has lived in isolation upon your local machine (http://localhost). But code kept solely on localhost helps no one!

Deployment is the sacred ritual of compiling, optimizing, and broadcasting your web application to the global edge network so anyone on Earth can visit your website with a single URL.

Ignite the global beacon and let us deploy!`,
    },

    // Scene 2: Concept - Localhost vs Production Build
    {
      type: "lesson",
      subtitle: "From Dev to Prod",
      title: "Localhost vs. Production Build",
      text: `When developing locally:
• You run 'npm run dev' or 'vite'.
• The dev server provides Hot Module Replacement (HMR)—code updates in the browser the moment you save a file without full refreshes.
• Code is kept unminified and full of debugging metadata for developer convenience.

When preparing for Production:
• You run 'npm run build' (using Vite, Webpack, or Rollup).
• The bundler performs Tree-Shaking: deleting unused code.
• It Minifies HTML, CSS, and JS: removing whitespace, shortening variable names, and compressing assets into an ultra-lean 'dist/' (distribution) folder.`,
      code: `// In your terminal:
$ npm run build

// Output from Vite:
vite v5.0.0 building for production...
✓ 48 modules transformed.
dist/index.html                   0.85 kB │ gzip:  0.42 kB
dist/assets/index-3f1a2b.css      4.12 kB │ gzip:  1.60 kB
dist/assets/index-9c8e7d.js     142.30 kB │ gzip: 44.20 kB
✓ built in 340ms.`,
      tip: "The generated 'dist/' folder contains pure, static HTML, CSS, and JS files. It can be hosted on ANY static web server anywhere on the planet!",
      cards: [
        {
          title: "npm run build",
          icon: "🔨",
          description: "Compiles source JSX and styles into optimized static files.",
        },
        {
          title: "Tree-Shaking",
          icon: "🌳",
          description: "Automatically strips out unused library code to save bandwidth.",
        },
        {
          title: "Minification",
          icon: "🗜️",
          description: "Compresses file sizes so pages load in milliseconds.",
        },
      ],
    },

    // Scene 3: Concept - Modern Hosting Platforms
    {
      type: "lesson",
      subtitle: "The Cloud Edge",
      title: "Modern Hosting Platforms & CI/CD",
      text: `In the past, hosting a website meant paying for expensive physical servers and configuring Apache or Nginx by hand.

Today, modern static hosting providers make deployment automatic and free for developers:

1. Vercel: Created by Next.js team. Lightning-fast deployments, automatic preview URLs for every pull request, and zero-config edge CDN.
2. Netlify: Pioneer of Jamstack hosting. Instant builds from Git, serverless functions, and form handling.
3. GitHub Pages: Free hosting directly from your GitHub repository branches.

Continuous Deployment (CI/CD):
Whenever you run 'git push origin main', the hosting provider detects the commit, runs 'npm run build' automatically, and deploys the new version within seconds!`,
      code: `# The Git to Live Pipeline:
1. git add .
2. git commit -m "Add volcano boss quest"
3. git push origin main

# Vercel / Netlify automatically:
- Detects the push
- Runs: npm install && npm run build
- Distributes dist/ to 100+ global CDN edge servers
- Broadcasts: https://my-realm.vercel.app [LIVE! 🚀]`,
      tip: "Custom Domains: All major platforms allow you to connect your own domain (e.g., yourname.dev) with free automatic SSL (https://) certificates!",
      cards: [
        {
          title: "Vercel & Netlify",
          icon: "☁️",
          description: "Top-tier edge hosting with instant Git integration.",
        },
        {
          title: "CI / CD",
          icon: "🔄",
          description: "Continuous Integration & Deployment: push code, go live.",
        },
        {
          title: "Global CDN",
          icon: "🌍",
          description: "Serves your site from servers physically close to each visitor.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Volcano Deploy Lab
    {
      type: "activity",
      activityType: "volcanoDeployLab",
      title: "Summit of the World: Production Deploy Pipeline",
      subtitle: "Hands-on Activity",
      instructions: "Execute the production deployment pipeline! Click the 'Run vite build & Deploy' button to trigger the bundler, tree-shake assets, and broadcast your application live to the edge CDN network!",
      mentor: "Volcano Lord",
      kingdomId: "volcano",
    },

    // Scene 5: Interactive Quiz - Build Command
    {
      type: "interactive",
      subtitle: "Pipeline Exam",
      title: "The Production Command",
      question: "Which npm command is universally defined in package.json to compile and optimize a Vite or React project for production hosting?",
      options: [
        "npm run serve-forever",
        "npm run build",
        "npm run debug-max",
        "npm install internet",
      ],
      answer: 1,
      success: "Direct hit! 'npm run build' triggers the bundler to compile and output optimized static files into the distribution (dist/) directory.",
      failure: "Remember: 'npm run build' is the standard command for creating production-ready bundles.",
      explanation: "'npm run build' invokes the project's bundler (e.g. Vite or Webpack) to minify code, tree-shake dead modules, and generate static assets for deployment.",
    },

    // Scene 6: Environment Variables & Security
    {
      type: "lesson",
      subtitle: "Guarding Secrets",
      title: "Environment Variables (.env)",
      text: `When building applications that communicate with backend databases or third-party APIs (like Stripe, OpenAI, or Firebase), you will receive Secret API Keys.

NEVER EVER commit secret keys to GitHub or public repositories!

Instead, use Environment Variables (.env files):
• In Vite, public variables start with VITE_ (e.g. VITE_API_URL).
• Add .env and .env.local to your .gitignore file so Git ignores them.
• Configure environment variables securely in your Vercel or Netlify dashboard.`,
      code: `// .env file (NEVER committed to git!):
VITE_API_URL=https://api.webquest.realm
VITE_GAME_KEY=volcano_super_secret_9988

// Inside React code:
const apiUrl = import.meta.env.VITE_API_URL;
console.log("Connecting to:", apiUrl);`,
      tip: "If you accidentally push secret keys to a public GitHub repo, assume they are compromised immediately and revoke/regenerate them!",
      cards: [
        {
          title: ".gitignore",
          icon: "🙈",
          description: "Prevents node_modules/ and .env from being tracked in git.",
        },
        {
          title: "VITE_ Prefix",
          icon: "🔑",
          description: "Only variables prefixed with VITE_ are exposed to client code.",
        },
        {
          title: "Dashboard Config",
          icon: "⚙️",
          description: "Input production keys securely on Vercel or Netlify.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Gitignore
    {
      type: "choice",
      subtitle: "Security Firewall",
      title: "The Git Secret Guard",
      question: "Which file is used in a repository to tell Git which files (such as node_modules/ and .env) should NEVER be committed or pushed?",
      options: [".gitconfig", ".gitignore", "package.json", "README.md"],
      answer: 1,
      explanation: "The .gitignore file specifies intentionally untracked files that Git should ignore, preventing sensitive keys and bulky node_modules from polluting the repo.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Configure the Deployment Manifest",
      subtitle: "Coding Challenge",
      instructions: `Configure your production deployment manifest!

In the starter code:
1. Set the site title to "WebQuest Live Summit".
2. Configure a live production link pointing to "https://webquest.realm.app".
3. Display the green "🚀 Status: Deployed to Global Edge" indicator.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #100603; color: #f97316; font-family: monospace; text-align: center; padding: 20px; }
    .deploy-card { background: #240a05; border: 2px solid #f97316; border-radius: 12px; padding: 24px; max-width: 380px; margin: 0 auto; }
    .status { background: rgba(16,185,129,0.2); color: #34d399; padding: 6px 12px; border-radius: 20px; font-weight: bold; display: inline-block; margin-top: 12px; }
    a { color: #38bdf8; text-decoration: none; font-weight: bold; }
  </style>
</head>
<body>
  <div class="deploy-card">
    <h2>🌐 Deployment Station</h2>
    <p>Target: <a href="https://webquest.realm.app" target="_blank">https://webquest.realm.app</a></p>
    <div class="status">🚀 Status: Deployed to Global Edge</div>
  </div>
</body>
</html>`,
      solution: `https://webquest.realm.app`,
      hints: [
        "Ensure the link has href='https://webquest.realm.app'.",
        "The status badge displays Status: Deployed to Global Edge.",
      ],
      xp: 300,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Broadcast to the World!",
      subtitle: "Volcano — Lesson 4",
      mentor: "Volcano Lord",
      dialogue: `YOUR BEACON SHINES ACROSS THE GLOBAL EDGE!

Your creations are no longer trapped on localhost—they belong to the world! With build pipelines, tree-shaking, and continuous deployment, you have achieved the operational mastery of a modern web engineer.

Now, take a deep breath. Gather every spark of knowledge you have forged.

The Volcano Overlord awakens in the magma chamber... THE FINAL BOSS QUEST HAS ARRIVED!`,
      rewards: [
        { label: "XP Earned", value: "+300 XP" },
        { label: "Title Unlocked", value: "Summit Vanguard" },
        { label: "New Skill", value: "Production Bundles & Cloud Deployment" },
      ],
    },
  ],
};

export default volcanoLesson4;
