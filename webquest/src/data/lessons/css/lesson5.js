// =======================================================
// 💧 CSS River
// Lesson 5 — Grid & Responsive (Cascading Falls)
// Mentor: River Sage
// =======================================================

const cssLesson5 = {
  id: "css-lesson-5",
  lessonNumber: 5,
  title: "Grid & Responsive",
  subtitle: "Cascading Falls",
  quest: "Cascading Falls",
  kingdom: "CSS River",
  mentor: "River Sage",
  difficulty: 3,
  xpReward: 200,
  nextLesson: "js-lesson-1",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter V",
      title: "The Grand Cascade",
      mentor: "River Sage",
      image: null,
      dialogue: `We have arrived at the crest of the Cascading Falls, the final and grandest trial of the CSS River.

Look out upon the vast valley below. Travelers visit the web through every manner of looking glass—giant desktop monitors, laptops, tablets, and handheld smartphones.

Water has no fixed shape. It flows into a cup and becomes the cup; it flows into a river and becomes the river.

Today, you learn CSS Grid for 2D master layouts, and Responsive Design with Media Queries, so your creations look breathtaking on every screen.`,
    },

    // Scene 2: Concept - CSS Grid 2D Layouts
    {
      type: "lesson",
      subtitle: "The Two-Dimensional Realm",
      title: "CSS Grid: Rows & Columns",
      text: `While Flexbox is designed for 1-dimensional layouts (a single row OR a single column), CSS Grid is built for 2-dimensional layouts (rows AND columns simultaneously)!

Key CSS Grid superpowers:
• display: grid (activates grid container)
• grid-template-columns: defines columns (e.g. repeat(3, 1fr) for 3 equal columns)
• gap: adds spacing between grid cells
• The 'fr' unit (fraction): represents a fraction of the available free space.`,
      code: `/* 3-column responsive card grid */
.grid-container {
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 3 equal columns */
  gap: 24px;                             /* Space between cards */
}

/* 2-column layout with sidebar and main content */
.page-layout {
  display: grid;
  grid-template-columns: 250px 1fr;      /* Fixed sidebar + fluid main */
  gap: 32px;
}`,
      tip: "Use 'repeat(3, 1fr)' instead of writing '1fr 1fr 1fr'. It is cleaner, faster, and easier to update!",
      cards: [
        {
          title: "display: grid",
          icon: "🏁",
          description: "Turns the container into a powerful 2D grid matrix.",
        },
        {
          title: "1fr (Fraction)",
          icon: "🍰",
          description: "Takes one fraction of the remaining free container space.",
        },
        {
          title: "repeat(n, size)",
          icon: "🔁",
          description: "Shortcut to repeat identical columns: repeat(3, 1fr).",
        },
      ],
    },

    // Scene 3: GAMIFIED ACTIVITY - Grid Watermill Matrix!
    {
      type: "activity",
      activityType: "gridLab",
      title: "Cascading Watermill Grid Matrix",
      subtitle: "Hands-on Activity",
      instructions: "Orchestrate the river watermill matrix! Switch between 1 Column (Mobile), 2 Columns (Tablet), and 3 Columns (Desktop) and adjust the grid-gap to see two-dimensional grid layout adapt in real time!",
    },

    // Scene 4: Interactive Quiz - Grid Columns
    {
      type: "interactive",
      subtitle: "Grid Geometry",
      title: "Fractional Power",
      question: "What does the declaration 'grid-template-columns: repeat(3, 1fr);' create in a grid container?",
      options: [
        "3 columns with fixed 100px width each",
        "3 columns that each take an equal 1/3 share of available space",
        "1 column that repeats 3 times vertically",
        "3 rows of variable heights",
      ],
      answer: 1,
      success: "Precise calculation! 'repeat(3, 1fr)' divides the container into 3 equal-width flexible columns.",
      failure: "Remember: 'grid-template-columns' defines vertical columns, and 1fr means 1 fraction of free space.",
      explanation: "repeat(3, 1fr) is shorthand for '1fr 1fr 1fr', creating 3 flexible columns of equal width.",
    },

    // Scene 5: Responsive Design & Media Queries
    {
      type: "lesson",
      subtitle: "Fluid Adaptation",
      title: "Responsive Design & Media Queries",
      text: `A responsive website adapts seamlessly to any screen width.

CSS achieves this through Media Queries (@media). A media query applies a block of CSS ONLY when a certain condition is met (such as screen width).

Common responsive breakpoints:
• Mobile screens: max-width: 640px or 768px
• Tablets: 768px to 1024px
• Desktops: 1024px and wider`,
      code: `/* Default: 3 columns for desktop */
.gallery {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
}

/* Tablet: switch to 2 columns */
@media (max-width: 900px) {
  .gallery {
    grid-template-columns: repeat(2, 1fr);
  }
}

/* Mobile: switch to 1 single column */
@media (max-width: 600px) {
  .gallery {
    grid-template-columns: 1fr;
  }
}`,
      tip: "With media queries, you only need to override the specific properties that change on smaller screens!",
      cards: [
        {
          title: "@media (max-width)",
          icon: "📱",
          description: "Applies CSS rules when viewport width is below a threshold.",
        },
        {
          title: "Breakpoints",
          icon: "⚡",
          description: "Standard target widths: 640px (phone), 768px (tablet), 1024px (laptop).",
        },
        {
          title: "Fluid Units",
          icon: "🌊",
          description: "Use %, rem, and fr rather than hardcoded px where possible.",
        },
      ],
    },

    // Scene 6: Quiz - Media Query Syntax
    {
      type: "quiz",
      subtitle: "Adaptive Gate",
      title: "The Mobile Breakpoint",
      question: "Which CSS rule applies styles ONLY when the visitor's screen width is 768px or narrower?",
      options: [
        "@screen (screen < 768px) { ... }",
        "@media (max-width: 768px) { ... }",
        "@responsive (mobile: 768px) { ... }",
        "@device-width: 768px { ... }",
      ],
      answer: 1,
      explanation: "@media (max-width: 768px) is the standard CSS media query syntax that targets viewports with a maximum width of 768px.",
    },

    // Scene 7: Mobile-First Strategy
    {
      type: "lesson",
      subtitle: "The Wisdom of Water",
      title: "The Mobile-First Strategy",
      text: `In modern web development, the best practice is 'Mobile-First':

1. Write your base CSS rules designed for mobile screens (clean, single-column, readable).
2. Use '@media (min-width: 768px)' to add columns and wider layouts as the screen grows!

This makes mobile loading lightning fast and avoids complicated layout overrides.`,
      code: `/* 1. Base styles: Mobile (1 column) */
.card-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 16px;
}

/* 2. Min-width query: Tablet & Desktop (expands to 3 columns) */
@media (min-width: 768px) {
  .card-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
  }
}`,
      tip: "'min-width' queries mean: 'Apply these styles when the screen is AT LEAST this wide'. This is the foundation of mobile-first design.",
      cards: [
        {
          title: "Mobile First",
          icon: "📱",
          description: "Start simple for small screens; progressively enhance for desktops.",
        },
        {
          title: "min-width queries",
          icon: "📈",
          description: "Scales up smoothly: @media (min-width: 768px).",
        },
        {
          title: "Viewport Meta",
          icon: "📐",
          description: "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">",
        },
      ],
    },

    // Scene 8: Choice Quiz - Grid vs Flexbox
    {
      type: "choice",
      subtitle: "Archmage Comparison",
      title: "Grid vs Flexbox",
      question: "When should you prefer CSS Grid over Flexbox?",
      options: [
        "When aligning items in a simple 1D row like a navbar",
        "When designing a complex 2D layout with both rows and columns simultaneously",
        "When you only want to change text colors",
        "CSS Grid is deprecated and Flexbox should always be used",
      ],
      answer: 1,
      explanation: "CSS Grid is purpose-built for two-dimensional layouts (rows and columns together), whereas Flexbox excels at one-dimensional alignment.",
    },

    // Scene 9: Hands-on Challenge
    {
      type: "challenge",
      title: "Build the Adaptive Falls Portal",
      subtitle: "Final CSS Challenge",
      instructions: `Construct a responsive 3-column card grid that switches to a single column on mobile!

Inside the <style> tags:
1. Target '.card-grid' and configure CSS Grid:
   - 'display: grid'
   - 'grid-template-columns: repeat(3, 1fr)'
   - 'gap: 20px'
2. Add a media query for mobile:
   '@media (max-width: 600px) {
      .card-grid {
        grid-template-columns: 1fr;
      }
    }'`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background: #06111e;
      color: #e2e8f0;
      font-family: sans-serif;
      padding: 20px;
    }

    /* 1. Desktop: 3-column CSS Grid */
    .card-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
    }

    /* 2. Mobile: 1-column responsive media query */
    @media (max-width: 600px) {
      .card-grid {
        grid-template-columns: 1fr;
      }
    }

    .card {
      background: #0c1d32;
      border: 1px solid #1e3a5f;
      padding: 20px;
      border-radius: 12px;
      text-align: center;
    }
  </style>
</head>
<body>
  <h2 style="color: #38bdf8; text-align: center;">Cascading Falls Portal</h2>
  <div class="card-grid">
    <div class="card">
      <h3 style="color: #38bdf8;">💧 Currents</h3>
      <p style="color: #94a3b8; font-size: 14px;">Basics & Selectors</p>
    </div>
    <div class="card">
      <h3 style="color: #38bdf8;">🌈 Rapids</h3>
      <p style="color: #94a3b8; font-size: 14px;">Colors & Fonts</p>
    </div>
    <div class="card">
      <h3 style="color: #38bdf8;">🌊 Falls</h3>
      <p style="color: #94a3b8; font-size: 14px;">Grid & Responsive</p>
    </div>
  </div>
</body>
</html>`,
      solution: `grid-template-columns`,
      hints: [
        "Set display: grid and grid-template-columns: repeat(3, 1fr) on .card-grid.",
        "Add gap: 20px for clean spacing between grid items.",
        "Use @media (max-width: 600px) to collapse columns into 1fr for mobile screens.",
      ],
      xp: 200,
    },

    // Scene 10: Quest Reward
    {
      type: "reward",
      title: "CSS River Conquered!",
      subtitle: "CSS River — Kingdom Complete",
      mentor: "River Sage",
      dialogue: `By the eternal tides—you have done it, explorer!

You have mastered the entire realm of CSS River:
• Selectors, Declarations, and External Stylesheets
• Colors, Hex codes, Typography, and Gradients
• The Box Model, Padding, Borders, and Margins
• Flexbox Rows, Alignment, and Centering
• CSS Grid 2D matrices and Responsive Media Queries

You are now a true Cascading Archmage. Ahead rise the thunderous peaks of the JavaScript Mountains. Go forth and awaken logic in your creations!`,
      rewards: [
        { label: "XP Earned", value: "+200 XP" },
        { label: "Crown Earned", value: "Cascading Archmage" },
        { label: "Kingdom Unlocked", value: "JavaScript Mountains Ready" },
      ],
    },
  ],
};

export default cssLesson5;
