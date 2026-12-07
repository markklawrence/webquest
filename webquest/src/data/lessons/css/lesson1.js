// =======================================================
// 💧 CSS River
// Lesson 1 — CSS Basics (Whispering Currents)
// Mentor: River Sage
// =======================================================

const cssLesson1 = {
  id: "css-lesson-1",
  lessonNumber: 1,
  title: "CSS Basics",
  subtitle: "Whispering Currents",
  quest: "Whispering Currents",
  kingdom: "CSS River",
  mentor: "River Sage",
  difficulty: 2,
  xpReward: 100,
  nextLesson: "css-lesson-2",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter I",
      title: "The Flowing Current",
      mentor: "River Sage",
      image: null,
      dialogue: `Greetings, traveler of the code. I am the River Sage, guardian of the CSS River.

You have laid a solid foundation in the HTML Forest. But tell me—have you noticed how plain raw HTML looks? Like bare branches and uncarved stone.

CSS—Cascading Style Sheets—is the living water that washes over that stone. It brings radiant colors, elegant typography, fluid layouts, and graceful animations.

Open your mind to the current, young stylist. Today, you learn the sacred rules of styling the web.`,
    },

    // Scene 2: Concept - What is CSS?
    {
      type: "lesson",
      subtitle: "The Living Water",
      title: "What is CSS?",
      text: `CSS stands for Cascading Style Sheets.

While HTML defines the structure and meaning of your content (the skeleton), CSS controls the visual presentation and aesthetics (the skin, clothing, and atmosphere).

The word "Cascading" means styles flow down like a river. If multiple rules target the same element, CSS follows specific priority rules (inheritance, specificity, and order) to decide which style wins.`,
      code: `/* Without CSS: plain black text on white background */
/* With CSS: radiant cyan heading with glowing shadows */

h1 {
  color: #38bdf8;
  font-size: 32px;
  text-align: center;
}`,
      tip: "Remember: Keep structure in HTML and style in CSS. Never use HTML tags to change colors or spacing!",
      cards: [
        {
          title: "Structure (HTML)",
          icon: "🧱",
          description: "Headings, paragraphs, buttons, forms, and images.",
        },
        {
          title: "Presentation (CSS)",
          icon: "🎨",
          description: "Colors, fonts, spacing, sizing, positioning, and layouts.",
        },
        {
          title: "The Cascade",
          icon: "💧",
          description: "Rules flow downward and combine harmoniously.",
        },
      ],
    },

    // Scene 3: Concept - CSS Rule Anatomy with Visual Diagram
    {
      type: "lesson",
      subtitle: "Syntax of the Sage",
      title: "Anatomy of a CSS Rule",
      diagram: "cssSyntax",
      text: `Every CSS rule consists of two main parts:
1. Selector: points to the HTML element you want to style (e.g. h1, p, .button).
2. Declaration Block: enclosed in curly braces { }, containing one or more declarations.

Each declaration has a Property (what to change) and a Value (how to change it), separated by a colon and ending with a semicolon.`,
      code: `selector {
  property: value;
}

/* Example: */
p {
  color: #e2e8f0;       /* changes text color */
  font-size: 18px;      /* changes font size */
  line-height: 1.6;     /* improves readability */
}`,
      tip: "Always end every CSS declaration with a semicolon (;). Forgetting a semicolon is the #1 reason CSS rules fail to render!",
      cards: [
        {
          title: "Selector",
          icon: "🎯",
          description: "Specifies which element to target.",
        },
        {
          title: "Property",
          icon: "⚙️",
          description: "The style feature you want to change.",
        },
        {
          title: "Value",
          icon: "💎",
          description: "The new setting applied to that property.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Color Dye Lab!
    {
      type: "activity",
      activityType: "colorLab",
      title: "River Color Dye Workbench",
      subtitle: "Hands-on Activity",
      instructions: "Awaken the River Shrine! Click the 'Cyan Current' swatch (#38bdf8) or experiment with other color crystals to channel living color into the shrine text and water in real-time!",
      targetGoal: "#38bdf8",
    },

    // Scene 5: Interactive Quiz - Code Completion
    {
      type: "interactive",
      subtitle: "Trial of the Current",
      title: "Targeting Paragraphs",
      question: "Which CSS declaration correctly turns all paragraph text into bright aqua (#00ffff)?",
      options: [
        "p { text-color: #00ffff; }",
        "p { color: #00ffff; }",
        "<p style=\"#00ffff\">",
        "p = #00ffff;",
      ],
      answer: 1,
      success: "Splendid! In CSS, the property to change text color is simply 'color:', not 'text-color'.",
      failure: "Take heed: CSS uses the 'color' property for text color, wrapped inside curly braces with selector 'p'.",
      explanation: "In CSS, 'color' controls the text color of an element. 'text-color' does not exist in standard CSS.",
    },

    // Scene 6: 3 Ways to Apply CSS
    {
      type: "lesson",
      subtitle: "Three Streams",
      title: "3 Ways to Apply CSS to HTML",
      text: `There are three ways to link CSS styles to your HTML document:

1. External Stylesheet (Best Practice): Written in a separate .css file and connected via <link> in the <head>. Clean, scalable, and reusable across all pages!
2. Internal CSS: Placed inside <style> tags within the <head> of an HTML document. Good for single-page tests.
3. Inline Styles: Written directly on an element using the style="" attribute. Hard to maintain; avoid for production.`,
      code: `<!-- 1. External (Recommended) -->
<link rel="stylesheet" href="style.css">

<!-- 2. Internal -->
<style>
  h1 { color: #38bdf8; }
</style>

<!-- 3. Inline (Avoid) -->
<h1 style="color: #38bdf8;">Whispering River</h1>`,
      tip: "Professional web developers almost always use External Stylesheets because they keep code clean and load faster via browser caching.",
      cards: [
        {
          title: "External",
          icon: "📜",
          description: "Best practice: <link rel=\"stylesheet\" href=\"...\"> in <head>.",
        },
        {
          title: "Internal",
          icon: "📄",
          description: "Inside <style> tag in the HTML <head> section.",
        },
        {
          title: "Inline",
          icon: "⚡",
          description: "Inside an element's style attribute. Quick, but messy.",
        },
      ],
    },

    // Scene 7: Choice Quiz - Linking External CSS
    {
      type: "choice",
      subtitle: "Sage's Test",
      title: "The Sacred Link Tag",
      question: "Where should the <link rel=\"stylesheet\" href=\"style.css\"> tag be placed in your HTML file?",
      options: [
        "Inside the <body> tag at the very bottom",
        "Inside the <head> tag of the document",
        "Inside a <footer> tag",
        "Before the <!DOCTYPE html> declaration",
      ],
      answer: 1,
      explanation: "External stylesheets are always linked inside the <head> section so the browser loads the styles before rendering the page content.",
    },

    // Scene 8: Selectors - Element, Class, ID
    {
      type: "lesson",
      subtitle: "Precision Aim",
      title: "Targeting: Tags, Classes & IDs",
      text: `To style specific elements without affecting everything, CSS provides classes and IDs:

• Element Selector (e.g. p): Styles EVERY paragraph on the page.
• Class Selector (.className): Targets elements with class="...". Reusable across many elements!
• ID Selector (#idName): Targets a single unique element with id="...". Use sparingly.`,
      code: `/* 1. Element Selector — all h2s */
h2 {
  color: #94a3b8;
}

/* 2. Class Selector (prefix with a dot .) */
.river-card {
  background-color: #0f172a;
  border: 1px solid #38bdf8;
}

/* 3. ID Selector (prefix with a hash #) */
#hero-title {
  color: #38bdf8;
  font-size: 40px;
}`,
      tip: "Class selectors start with a period (.card), while ID selectors start with a hashtag (#hero). Remember: classes are reusable, IDs are unique!",
      cards: [
        {
          title: ".class",
          icon: "🏷️",
          description: "Dot prefix (.river-card). Can be used on many elements.",
        },
        {
          title: "#id",
          icon: "🔑",
          description: "Hash prefix (#hero). Unique to only one element per page.",
        },
        {
          title: "element",
          icon: "🌐",
          description: "No prefix (h1, p). Targets all matching elements.",
        },
      ],
    },

    // Scene 9: Hands-on Challenge
    {
      type: "challenge",
      title: "Style the River Sanctuary",
      subtitle: "Hands-on Trial",
      instructions: `The River Sanctuary needs your styling magic!

Inside the <style> tags, write CSS rules to:
1. Target the <h1> and set its 'color' to '#38bdf8' (cyan).
2. Target the class '.quote' and set its 'color' to '#94a3b8' and 'font-style' to 'italic'.
3. Target the button with class '.btn' and give it 'background-color: #0284c7' and 'color: white'.`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    /* 1. Style the h1 heading with cyan color */
    h1 {
      color: #38bdf8;
    }

    /* 2. Style .quote with #94a3b8 color and italic style */
    .quote {
      color: #94a3b8;
      font-style: italic;
    }

    /* 3. Style .btn with background-color and white text */
    .btn {
      background-color: #0284c7;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 8px;
      cursor: pointer;
    }
  </style>
</head>
<body style="background: #0b1120; font-family: sans-serif; padding: 20px; text-align: center;">
  <h1>River Sanctuary</h1>
  <p class="quote">"Where beauty flows through every code."</p>
  <button class="btn">Drink from the River</button>
</body>
</html>`,
      solution: `color: #38bdf8`,
      hints: [
        "Make sure to target h1, .quote, and .btn inside the <style> tags.",
        "Remember that classes start with a dot like .quote and .btn.",
        "Check your semicolons at the end of each CSS property line!",
      ],
      xp: 100,
    },

    // Scene 10: Quest Reward
    {
      type: "reward",
      title: "Whispering Currents Mastered!",
      subtitle: "CSS River — Lesson 1",
      mentor: "River Sage",
      dialogue: `Impressive, young explorer! The waters of CSS River now respond to your commands.

You understand the anatomy of a CSS rule, the difference between tags, classes, and IDs, and how stylesheets bring static HTML to life.

Next, we shall venture deeper into the rapids to master the sacred art of Colors and Typography!`,
      rewards: [
        { label: "XP Earned", value: "+100 XP" },
        { label: "Title Unlocked", value: "Tide Caller" },
        { label: "New Skill", value: "CSS Selectors & Rules" },
      ],
    },
  ],
};

export default cssLesson1;
