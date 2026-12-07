// =======================================================
// 💧 CSS River
// Lesson 3 — The Box Model (Stone Foundations)
// Mentor: River Sage
// =======================================================

const cssLesson3 = {
  id: "css-lesson-3",
  lessonNumber: 3,
  title: "Box Model",
  subtitle: "Stone Foundations",
  quest: "Stone Foundations",
  kingdom: "CSS River",
  mentor: "River Sage",
  difficulty: 2,
  xpReward: 140,
  nextLesson: "css-lesson-4",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter III",
      title: "The Stepping Stones",
      mentor: "River Sage",
      image: null,
      dialogue: `Pause your steps upon these river rocks, adventurer.

Do you see how each stone holds its own ground in the stream? It has a solid core, a mossy surface cushion, a firm perimeter, and space separating it from neighboring stones.

In CSS, EVERY single element on a webpage—from an entire container down to a tiny icon—is an invisible rectangular box.

Master the Box Model, and you will control space, sizing, and borders with absolute authority.`,
    },

    // Scene 2: Concept - The 4 Layers with Architectural Diagram
    {
      type: "lesson",
      subtitle: "Four Concentric Rings",
      title: "The 4 Layers of the Box Model",
      diagram: "boxModel",
      text: `Every HTML element box consists of 4 concentric layers, working from the inside out:

1. Content: The actual text, image, or child element inside (e.g. width: 300px; height: 100px).
2. Padding: Transparent cushion INSIDE the border, around the content.
3. Border: The visible outer line wrapping the padding and content.
4. Margin: Transparent clearance OUTSIDE the border, pushing other elements away.`,
      code: `/* Box Model in action */
.stone-card {
  width: 320px;          /* 1. Content width */
  padding: 24px;         /* 2. Inner cushion */
  border: 2px solid #38bdf8; /* 3. Visible boundary */
  margin: 32px auto;     /* 4. Outer spacing & center */
  background: #0f172a;
}`,
      tip: "Remember: Padding is INSIDE the border (colored by background). Margin is OUTSIDE the border (always transparent)!",
      cards: [
        {
          title: "Content",
          icon: "📦",
          description: "Core area containing text, images, or nested elements.",
        },
        {
          title: "Padding",
          icon: "🛋️",
          description: "Internal breathing room between content and border.",
        },
        {
          title: "Border & Margin",
          icon: "🛡️",
          description: "Border is the edge; Margin pushes outside neighbors away.",
        },
      ],
    },

    // Scene 3: GAMIFIED ACTIVITY - Box Model Lab Workbench!
    {
      type: "activity",
      activityType: "boxModelLab",
      title: "Stone Mason: Interactive Box Model",
      subtitle: "Hands-on Activity",
      instructions: "Sculpt the Stepping Stone! Drag the padding slider (inner cushion) and margin slider (outer clearance) to see how concentric boxes expand and push space in real time!",
    },

    // Scene 4: Interactive Quiz - Padding vs Margin
    {
      type: "interactive",
      subtitle: "Trial of Boundaries",
      title: "Inner Space vs Outer Space",
      question: "You want to create 16px of breathing room INSIDE a button between the text and its colored border. Which property do you use?",
      options: [
        "margin: 16px;",
        "padding: 16px;",
        "border-spacing: 16px;",
        "gap: 16px;",
      ],
      answer: 1,
      success: "Spot on! Padding expands the cushion INSIDE the element's border. Margin pushes other elements away on the outside.",
      failure: "Remember: Padding is the internal cushion between content and border. Margin is on the outside.",
      explanation: "Padding is applied inside the border, expanding the clickable background area. Margin creates space outside the border.",
    },

    // Scene 5: The Golden Rule: box-sizing: border-box
    {
      type: "lesson",
      subtitle: "The Ancient Secret",
      title: "The Magic of 'box-sizing: border-box'",
      text: `By default in legacy CSS (content-box), when you set width: 200px and padding: 20px, the total rendered width becomes 240px! This caused countless broken layouts.

Modern web development uses:
* { box-sizing: border-box; }

With border-box, the width you specify INCLUDES both padding and border! If you set width: 200px and padding: 20px, the total width stays exactly 200px.`,
      code: `/* Universal box-sizing reset (Used on 99% of modern sites) */
*, *::before, *::after {
  box-sizing: border-box;
}

/* Now a 300px card with 20px padding remains exactly 300px wide! */
.card {
  width: 300px;
  padding: 20px;
  border: 1px solid #38bdf8;
}`,
      tip: "Always add `box-sizing: border-box` to your CSS resets. It prevents layout headaches and makes calculations intuitive!",
      cards: [
        {
          title: "content-box",
          icon: "❌",
          description: "Default legacy mode. Total width = width + padding + border (often overflows!).",
        },
        {
          title: "border-box",
          icon: "✅",
          description: "Modern standard. Total width stays fixed; padding fits inside.",
        },
        {
          title: "Universal Reset",
          icon: "⚡",
          description: "Apply * { box-sizing: border-box; } once at top of stylesheet.",
        },
      ],
    },

    // Scene 6: Quiz - Centering with Margin Auto
    {
      type: "quiz",
      subtitle: "Balance Trial",
      title: "Horizontal Centering",
      question: "How do you horizontally center a block element that has a fixed width (e.g. width: 600px)?",
      options: [
        "padding: auto;",
        "align: center;",
        "margin: 0 auto;",
        "center: true;",
      ],
      answer: 2,
      explanation: "Setting 'margin: 0 auto;' gives 0 margin to top/bottom and automatically splits remaining horizontal space equally between left and right.",
    },

    // Scene 7: Borders & Rounded Corners
    {
      type: "lesson",
      subtitle: "Carving Edges",
      title: "Borders & border-radius",
      text: `Borders can be customized with width, style, and color:
• border: 2px solid #38bdf8;
• border-style can be: solid, dashed, dotted, or none.

To smooth out sharp corners, use 'border-radius':
• border-radius: 8px (subtle rounded corners)
• border-radius: 9999px (pill-shaped buttons)
• border-radius: 50% on a square element makes a perfect circle avatar!`,
      code: `/* Pill button */
.pill-button {
  border: 2px solid #38bdf8;
  border-radius: 9999px;
  padding: 12px 28px;
}

/* Perfect circle avatar */
.avatar {
  width: 80px;
  height: 80px;
  border-radius: 50%;
  border: 3px solid #06b6d4;
}`,
      tip: "To make an element a circular badge or portrait, set width and height to equal values, then add border-radius: 50%!",
      cards: [
        {
          title: "border shorthand",
          icon: "✏️",
          description: "border: width style color; (e.g. 2px solid cyan).",
        },
        {
          title: "border-radius",
          icon: "🔄",
          description: "Smooths rectangle corners into rounded cards or pills.",
        },
        {
          title: "50% Circle",
          icon: "⚪",
          description: "Equal width/height + border-radius: 50% = circular avatar.",
        },
      ],
    },

    // Scene 8: Choice Quiz - Circular Avatars
    {
      type: "choice",
      subtitle: "Geomancer's Riddle",
      title: "The Circle of Water",
      question: "What CSS property and value turns a square 64px by 64px image into a perfect circular avatar?",
      options: [
        "border-shape: circle;",
        "border-radius: 50%;",
        "clip-path: round;",
        "corner-smoothing: 100%;",
      ],
      answer: 1,
      explanation: "Setting 'border-radius: 50%' rounds each corner by 50% of the element's width/height, creating a circle on square elements.",
    },

    // Scene 9: Hands-on Challenge
    {
      type: "challenge",
      title: "Construct the Stepping Stone Card",
      subtitle: "Hands-on Trial",
      instructions: `Forge the sacred Stepping Stone Card using the Box Model!

Inside the <style> tags:
1. Target '.stone-card' and set:
   - 'padding: 24px' (inner breathing room)
   - 'border: 2px solid #38bdf8' (radiant cyan border)
   - 'border-radius: 16px' (smooth rounded corners)
   - 'margin: 0 auto' (center horizontally)
   - 'box-sizing: border-box'`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background: #06101c;
      font-family: sans-serif;
      padding: 30px;
    }

    /* Style the .stone-card using the Box Model */
    .stone-card {
      max-width: 400px;
      background: #0f1e2e;
      color: #e2e8f0;
      padding: 24px;
      border: 2px solid #38bdf8;
      border-radius: 16px;
      margin: 0 auto;
      box-sizing: border-box;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="stone-card">
    <h2 style="color: #38bdf8; margin-top: 0;">Stepping Stone Card</h2>
    <p style="color: #94a3b8; font-size: 14px; line-height: 1.6;">
      Mastery over Content, Padding, Border, and Margin grants complete dominion over spacing.
    </p>
    <button style="background: #0284c7; color: white; border: none; padding: 10px 20px; border-radius: 8px;">
      Step Forward
    </button>
  </div>
</body>
</html>`,
      solution: `border-radius`,
      hints: [
        "Use padding: 24px inside .stone-card for internal cushioning.",
        "Add border: 2px solid #38bdf8 for the cyan border.",
        "Don't forget border-radius: 16px for smooth rounded corners!",
      ],
      xp: 140,
    },

    // Scene 10: Quest Reward
    {
      type: "reward",
      title: "Stone Foundations Mastered!",
      subtitle: "CSS River — Lesson 3",
      mentor: "River Sage",
      dialogue: `Tremendous work! You have conquered the Box Model.

No longer will unexpected margins displace your elements or padding push your containers off the screen.

Now the stream widens into the Great Confluence—where multiple elements must flow side by side. Next is Flexbox!`,
      rewards: [
        { label: "XP Earned", value: "+140 XP" },
        { label: "Title Unlocked", value: "Stone Mason of CSS" },
        { label: "New Skill", value: "The CSS Box Model" },
      ],
    },
  ],
};

export default cssLesson3;
