// =======================================================
// 💧 CSS River
// Lesson 2 — Colors & Typography (Palette of the Rapids)
// Mentor: River Sage
// =======================================================

const cssLesson2 = {
  id: "css-lesson-2",
  lessonNumber: 2,
  title: "Colors & Typography",
  subtitle: "Palette of the Rapids",
  quest: "Palette of the Rapids",
  kingdom: "CSS River",
  mentor: "River Sage",
  difficulty: 2,
  xpReward: 120,
  nextLesson: "css-lesson-3",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter II",
      title: "The Palette of the Rapids",
      mentor: "River Sage",
      image: null,
      dialogue: `Look closely into the water where the rapids swirl, explorer.

Do you see how the sunlight reflects countless hues—from deep indigo depths to sparkling crystalline cyan?

Words on a webpage are like ancient inscriptions carved on the riverbanks. If your font is unreadable or your colors clash, travelers will turn back.

Today, we weave the magic of Color Formats, Typography, and flowing Gradients.`,
    },

    // Scene 2: Concept - Color Formats
    {
      type: "lesson",
      subtitle: "The Sacred Hues",
      title: "CSS Color Formats",
      text: `CSS gives you four powerful ways to describe color:

1. Named Colors: Simple names like 'cyan', 'royalblue', or 'white' (140+ standard names).
2. HEX Codes: Hexadecimal format (#RRGGBB). Each pair runs from 00 (none) to FF (full intensity). E.g. #38bdf8.
3. RGB / RGBA: Red, Green, Blue from 0 to 255. RGBA adds an Alpha channel (opacity from 0 to 1). E.g. rgb(56, 189, 248) or rgba(56, 189, 248, 0.5).
4. HSL / HSLA: Hue (0-360 on color wheel), Saturation (%), and Lightness (%). Highly intuitive for designers!`,
      code: `/* All of these represent light river blue: */
color: skyblue;                         /* Named */
color: #38bdf8;                         /* Hex */
color: rgb(56, 189, 248);               /* RGB */
color: rgba(56, 189, 248, 0.85);        /* RGBA with 85% opacity */
color: hsl(199, 94%, 60%);              /* HSL */`,
      tip: "HEX codes are the industry standard for web design. Use RGBA or HEX with 8 digits (#38bdf880) when you need translucent overlays!",
      cards: [
        {
          title: "HEX (#RRGGBB)",
          icon: "🎨",
          description: "Compact & widely used. #000000 = black, #ffffff = white.",
        },
        {
          title: "RGBA",
          icon: "💧",
          description: "Adds an alpha channel: rgba(r, g, b, 0.5) for transparency.",
        },
        {
          title: "HSL",
          icon: "🌈",
          description: "Hue, Saturation, Lightness. Great for palette tweaking.",
        },
      ],
    },

    // Scene 3: Interactive Quiz - Hex Codes
    {
      type: "interactive",
      subtitle: "River Alchemist",
      title: "Deciphering Hexadecimal",
      question: "In the HEX color code #FF0000, which primary light color channel is set to maximum intensity?",
      options: [
        "Blue",
        "Green",
        "Red",
        "Yellow",
      ],
      answer: 2,
      success: "Exactly! In #RRGGBB, the first two characters (FF) control Red, followed by 00 for Green and 00 for Blue.",
      failure: "Remember the order: #RRGGBB. The first two letters represent Red (FF = 255 = maximum intensity).",
      explanation: "HEX codes use the #RRGGBB format. FF represents 255 (the maximum brightness) for the Red channel.",
    },

    // Scene 4: Typography & Font Properties
    {
      type: "lesson",
      subtitle: "The Written Rune",
      title: "Typography & Font Properties",
      text: `Typography sets the voice and mood of your website. Key font properties include:

• font-family: The font typeface. Always include fallback fonts ending in 'sans-serif' or 'serif'.
• font-size: Size of the text (e.g. 16px, 1.25rem, 2em).
• font-weight: Thickness of the font (e.g. normal (400), bold (700), 800).
• line-height: Vertical spacing between lines of text (e.g. 1.6 for comfortable reading).`,
      code: `body {
  /* Font stack with fallbacks */
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  font-size: 16px;
  line-height: 1.6;
  color: #e2e8f0;
}

h1 {
  font-family: 'Cinzel', serif;
  font-size: 2.5rem;      /* 40px */
  font-weight: 700;
  letter-spacing: 0.05em; /* Breathing room between letters */
}`,
      tip: "Always provide fallback fonts! If a user's computer doesn't have your custom font, the browser will seamlessly use the fallback.",
      cards: [
        {
          title: "font-family",
          icon: "🔤",
          description: "Chooses the font face: 'Inter', sans-serif.",
        },
        {
          title: "font-size",
          icon: "📏",
          description: "Controls scale: px for exact size, rem for responsive scale.",
        },
        {
          title: "line-height",
          icon: "📐",
          description: "Spacing between lines. 1.5 - 1.8 is ideal for reading.",
        },
      ],
    },

    // Scene 5: GAMIFIED ACTIVITY - Typography Lab Workbench!
    {
      type: "activity",
      activityType: "typographyLab",
      title: "Ancient Rune Typography Workbench",
      subtitle: "Hands-on Activity",
      instructions: "Transform the Ancient Tablet of Eldoria! Switch between font-families (Cinzel, Sans-Serif, Monospace), adjust the font-size slider, and toggle uppercase transformation to see live CSS in action!",
    },

    // Scene 6: Quiz - Line Height
    {
      type: "quiz",
      subtitle: "Typography Riddle",
      title: "Spacing the River Lines",
      question: "Which CSS property controls the vertical spacing between lines of text in a paragraph?",
      options: [
        "letter-spacing",
        "word-spacing",
        "line-height",
        "text-indent",
      ],
      answer: 2,
      explanation: "line-height controls the vertical height of line boxes, creating comfortable spacing between wrapped lines of text.",
    },

    // Scene 7: Text Styling & Gradients
    {
      type: "lesson",
      subtitle: "Liquid Reflections",
      title: "Text Alignment & CSS Gradients",
      text: `Beyond basic colors, CSS lets you create flowing backgrounds and sculpted text:

• text-align: Aligns text horizontally (left, center, right, justify).
• text-transform: Controls capitalization (uppercase, lowercase, capitalize).
• linear-gradient(): Blends multiple colors smoothly across an element.`,
      code: `/* Glowing river title */
.river-title {
  text-align: center;
  text-transform: uppercase;
  letter-spacing: 2px;
}

/* Water ripple gradient banner */
.water-banner {
  background: linear-gradient(135deg, #0284c7, #38bdf8, #06b6d4);
  color: white;
  padding: 30px;
  border-radius: 16px;
}`,
      tip: "Linear gradients can specify angles like 'to right', 'to bottom', or degree values like '135deg' for diagonal flows!",
      cards: [
        {
          title: "text-align",
          icon: "↔️",
          description: "center, left, right for horizontal text alignment.",
        },
        {
          title: "text-transform",
          icon: "🔠",
          description: "uppercase or capitalize to style headings without retyping.",
        },
        {
          title: "linear-gradient()",
          icon: "🌊",
          description: "Smooth color transitions: linear-gradient(to right, #0284c7, #38bdf8).",
        },
      ],
    },

    // Scene 8: Choice Quiz - Gradients
    {
      type: "choice",
      subtitle: "Flowing Currents",
      title: "The Gradient Spell",
      question: "Which CSS function creates a smooth, flowing transition between multiple colors on a background?",
      options: [
        "color-blend()",
        "linear-gradient()",
        "radial-filter()",
        "smooth-transition()",
      ],
      answer: 1,
      explanation: "linear-gradient() is the standard CSS function used in the background property to render smooth gradients along a directional axis.",
    },

    // Scene 9: Hands-on Challenge
    {
      type: "challenge",
      title: "Craft the River Lore Scroll",
      subtitle: "Hands-on Trial",
      instructions: `The River Sage has asked you to style the ancient River Lore Scroll!

Inside the <style> tags:
1. Target '.scroll-header' and give it 'text-align: center' and 'letter-spacing: 2px'.
2. Target '.scroll-body' and set 'line-height: 1.8' and 'font-size: 16px'.
3. Target '.river-badge' and apply a flowing gradient: 'background: linear-gradient(to right, #0284c7, #38bdf8)' with 'color: white'.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      background: #08111e;
      color: #e2e8f0;
      font-family: sans-serif;
      padding: 24px;
    }

    /* 1. Style .scroll-header */
    .scroll-header {
      text-align: center;
      letter-spacing: 2px;
      color: #38bdf8;
    }

    /* 2. Style .scroll-body with line-height and font-size */
    .scroll-body {
      line-height: 1.8;
      font-size: 16px;
      color: #94a3b8;
    }

    /* 3. Style .river-badge with linear-gradient and white text */
    .river-badge {
      display: inline-block;
      background: linear-gradient(to right, #0284c7, #38bdf8);
      color: white;
      padding: 8px 16px;
      border-radius: 9999px;
      font-weight: bold;
      font-size: 12px;
      text-transform: uppercase;
    }
  </style>
</head>
<body>
  <div style="max-w: 500px; margin: 0 auto; text-align: center;">
    <span class="river-badge">River Sage Wisdom</span>
    <h1 class="scroll-header">The Cascading Waters</h1>
    <p class="scroll-body">
      Water shapes the stone not through violence, but through persistence.
      So too does CSS shape raw markup into experiences of sublime wonder.
    </p>
  </div>
</body>
</html>`,
      solution: `linear-gradient`,
      hints: [
        "Set text-align: center on .scroll-header to center the title.",
        "Set line-height: 1.8 on .scroll-body for comfortable reading.",
        "Use background: linear-gradient(to right, #0284c7, #38bdf8) on .river-badge.",
      ],
      xp: 120,
    },

    // Scene 10: Quest Reward
    {
      type: "reward",
      title: "Palette of the Rapids Mastered!",
      subtitle: "CSS River — Lesson 2",
      mentor: "River Sage",
      dialogue: `Your eye for beauty is sharp, traveler! You now wield hex codes, rgba opacities, typography hierarchies, and shimmering gradients.

Your scrolls look worthy of royalty.

Now, prepare yourself. Ahead lie the rapids where elements collide—we must learn the sacred Box Model to govern spacing and borders!`,
      rewards: [
        { label: "XP Earned", value: "+120 XP" },
        { label: "Title Unlocked", value: "Chroma Weaver" },
        { label: "New Skill", value: "Typography & Gradients" },
      ],
    },
  ],
};

export default cssLesson2;
