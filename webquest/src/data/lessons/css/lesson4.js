// =======================================================
// 💧 CSS River
// Lesson 4 — Flexbox (The Great Confluence)
// Mentor: River Sage
// =======================================================

const cssLesson4 = {
  id: "css-lesson-4",
  lessonNumber: 4,
  title: "Flexbox",
  subtitle: "The Great Confluence",
  quest: "The Great Confluence",
  kingdom: "CSS River",
  mentor: "River Sage",
  difficulty: 3,
  xpReward: 170,
  nextLesson: "css-lesson-5",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter IV",
      title: "The Confluence of Streams",
      mentor: "River Sage",
      image: null,
      dialogue: `Hear the roar of the waters ahead, explorer!

This is the Great Confluence, where two mighty tributaries join into one. In ancient times, aligning elements side-by-side required clumsy floats and confusing hacks.

Then the CSS ancients gifted us Flexbox—the Flexible Box Layout Module.

With Flexbox, you command rows and columns, center items in a single breath, and distribute space with fluid elegance.`,
    },

    // Scene 2: Concept - display: flex & Axes
    {
      type: "lesson",
      subtitle: "The Flowing Axis",
      title: "Activating Flexbox: display: flex",
      text: `When you apply 'display: flex' to an element, it becomes a Flex Container, and its direct children instantly become Flex Items!

By default, flex items line up in a horizontal row.

Flexbox operates along two perpendicular axes:
1. Main Axis: The primary direction (default is row, left-to-right).
2. Cross Axis: Perpendicular to the main axis (default is top-to-bottom).`,
      code: `/* Flex container */
.navbar {
  display: flex;             /* Activates flexbox! */
  flex-direction: row;       /* row (default) or column */
}

/* Items now sit comfortably side-by-side without floats */
.nav-item {
  color: #38bdf8;
}`,
      tip: "Remember: 'display: flex' is applied to the PARENT container, not the individual child items!",
      cards: [
        {
          title: "Flex Container",
          icon: "🚢",
          description: "Parent with display: flex. Controls layout rules.",
        },
        {
          title: "Main Axis",
          icon: "➡️",
          description: "Primary flow (row: left-to-right; column: top-to-bottom).",
        },
        {
          title: "Cross Axis",
          icon: "⬇️",
          description: "Perpendicular axis used for vertical alignment.",
        },
      ],
    },

    // Scene 3: GAMIFIED ACTIVITY - Flexbox Fleet Workbench!
    {
      type: "activity",
      activityType: "flexboxLab",
      title: "Command the River Fleet",
      subtitle: "Hands-on Activity",
      instructions: "Align the 3 explorer rafts across the river channel! Click 'space-between' to deploy the fleet to patrol both shores, then test 'center' to rally midstream and adjust vertical alignment!",
    },

    // Scene 4: Interactive - justify-content
    {
      type: "interactive",
      subtitle: "The Alignment Spell",
      title: "Main Axis Alignment",
      question: "Which CSS property aligns and distributes flex items along the MAIN axis (e.g. centering them horizontally in a row)?",
      options: [
        "align-items: center;",
        "justify-content: center;",
        "text-align: center;",
        "flex-center: true;",
      ],
      answer: 1,
      success: "Correct! 'justify-content' aligns items along the main axis, while 'align-items' aligns them along the cross axis.",
      failure: "Think carefully: 'justify-content' commands the main axis. 'align-items' commands the cross axis.",
      explanation: "justify-content controls alignment along the main axis (flex-start, center, flex-end, space-between, space-around).",
    },

    // Scene 5: justify-content & align-items
    {
      type: "lesson",
      subtitle: "The Master Controls",
      title: "justify-content & align-items",
      text: `The two most famous properties in CSS layout:

• justify-content (Main Axis):
  - flex-start: packs items to the beginning
  - center: centers items
  - space-between: first item on left edge, last on right edge, equal space between!
  - space-evenly: equal space everywhere

• align-items (Cross Axis):
  - center: perfect vertical centering!
  - flex-start / flex-end: align to top or bottom
  - stretch: stretches items to fill container height`,
      code: `/* The ultimate trick: Perfect Centering in 3 lines! */
.hero-center {
  display: flex;
  justify-content: center; /* horizontal center */
  align-items: center;     /* vertical center */
  height: 100vh;
}

/* Classic modern navbar */
.nav-container {
  display: flex;
  justify-content: space-between; /* logo left, links right */
  align-items: center;            /* vertically aligned */
}`,
      tip: "Before Flexbox, vertical centering in CSS was notoriously difficult. With display: flex, justify-content: center, and align-items: center, it is now effortless!",
      cards: [
        {
          title: "space-between",
          icon: "↔️",
          description: "Ideal for navbars: logo on far left, nav links on far right.",
        },
        {
          title: "align-items: center",
          icon: "🎯",
          description: "Aligns all items vertically to the middle.",
        },
        {
          title: "gap: 20px",
          icon: "📏",
          description: "Adds clean spacing between items without margin hacks.",
        },
      ],
    },

    // Scene 6: Quiz - Navbar Formation
    {
      type: "quiz",
      subtitle: "Harbor Formation",
      title: "The River Port Navbar",
      question: "You want a navigation bar with a logo on the far left and navigation links pushed all the way to the far right. Which justify-content value achieves this?",
      options: [
        "justify-content: space-evenly;",
        "justify-content: space-between;",
        "justify-content: flex-end;",
        "justify-content: center;",
      ],
      answer: 1,
      explanation: "'space-between' places the first item at the start edge and the last item at the end edge, distributing all extra space evenly between them.",
    },

    // Scene 7: gap & flex-wrap
    {
      type: "lesson",
      subtitle: "Fluid Spacing",
      title: "Modern Spacing: 'gap' & 'flex-wrap'",
      text: `Modern CSS gives us two life-saving flexbox tools:

1. gap: Adds clean space between flex items without applying awkward margins to the last item! E.g. gap: 16px.
2. flex-wrap: By default, flexbox squishes all items onto a single line. Setting 'flex-wrap: wrap' allows overflowing cards to naturally wrap onto the next row!`,
      code: `/* Responsive card row */
.card-grid {
  display: flex;
  flex-wrap: wrap;        /* wraps cards to next row if screen is narrow */
  gap: 20px;              /* 20px gap horizontally and vertically */
  justify-content: center;
}

.card {
  width: 280px;
}`,
      tip: "Use 'gap' instead of margins between child elements! 'gap' only puts space BETWEEN items, never on the outer edges.",
      cards: [
        {
          title: "gap: 16px",
          icon: "📐",
          description: "Modern spacing between flex items in one clean line.",
        },
        {
          title: "flex-wrap: wrap",
          icon: "🔄",
          description: "Allows overflowing items to drop into the next row.",
        },
        {
          title: "flex: 1",
          icon: "📈",
          description: "Tells a flex item to grow and fill available space.",
        },
      ],
    },

    // Scene 8: Choice Quiz - Wrapping
    {
      type: "choice",
      subtitle: "Overflow Trial",
      title: "Taming the Riverbank",
      question: "What property allows flex items to wrap onto multiple lines when the browser window becomes too narrow?",
      options: [
        "flex-direction: break;",
        "overflow: wrap;",
        "flex-wrap: wrap;",
        "display: multi-row;",
      ],
      answer: 2,
      explanation: "By default flex-wrap is 'nowrap'. Setting 'flex-wrap: wrap' allows flex items to wrap into multiple rows as needed.",
    },

    // Scene 9: Hands-on Challenge
    {
      type: "challenge",
      title: "Construct the River Port Navbar",
      subtitle: "Hands-on Trial",
      instructions: `Build a modern, flexible navigation bar for the River Port!

Inside the <style> tags:
1. Target '.navbar' and add:
   - 'display: flex'
   - 'justify-content: space-between' (pushes logo left and nav links right)
   - 'align-items: center' (vertically aligns both)
2. Target '.nav-links' and add:
   - 'display: flex'
   - 'gap: 20px' (spacing between links)`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background: #06101e;
      color: #e2e8f0;
      font-family: sans-serif;
      margin: 0;
      padding: 20px;
    }

    /* 1. Style .navbar with flexbox */
    .navbar {
      display: flex;
      justify-content: space-between;
      align-items: center;
      background: #0b1a2e;
      border: 1px solid #1e3a5f;
      padding: 16px 24px;
      border-radius: 12px;
    }

    /* 2. Style .nav-links with flexbox and gap */
    .nav-links {
      display: flex;
      gap: 20px;
      list-style: none;
      margin: 0;
      padding: 0;
    }

    .nav-links a {
      color: #38bdf8;
      text-decoration: none;
      font-weight: 500;
    }
  </style>
</head>
<body>
  <nav class="navbar">
    <div style="font-weight: bold; font-size: 20px; color: #38bdf8;">
      💧 River Port
    </div>
    <ul class="nav-links">
      <li><a href="#">Canals</a></li>
      <li><a href="#">Fleet</a></li>
      <li><a href="#">Tides</a></li>
      <li><a href="#">Sanctuary</a></li>
    </ul>
  </nav>
</body>
</html>`,
      solution: `display: flex`,
      hints: [
        "Use display: flex and justify-content: space-between on .navbar.",
        "Add align-items: center to .navbar for vertical centering.",
        "Make .nav-links a flex container with gap: 20px.",
      ],
      xp: 170,
    },

    // Scene 10: Quest Reward
    {
      type: "reward",
      title: "The Great Confluence Mastered!",
      subtitle: "CSS River — Lesson 4",
      mentor: "River Sage",
      dialogue: `Magnificent flow, explorer! You have mastered Flexbox.

Navbars, card lists, buttons, and centering now submit to your command.

Only one final trial remains in the CSS River—the mighty Cascading Falls, where 2D Grids and Responsive Design await!`,
      rewards: [
        { label: "XP Earned", value: "+170 XP" },
        { label: "Title Unlocked", value: "Flex Commander" },
        { label: "New Skill", value: "Flexbox Layouts" },
      ],
    },
  ],
};

export default cssLesson4;
