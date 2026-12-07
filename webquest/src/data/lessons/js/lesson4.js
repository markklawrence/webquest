// =======================================================
// ⚡ JavaScript Mountains
// Lesson 4 — DOM Manipulation (Awakening Elements)
// Mentor: Thunder Peak
// =======================================================

const jsLesson4 = {
  id: "js-lesson-4",
  lessonNumber: 4,
  title: "DOM Manipulation",
  subtitle: "Awakening Elements",
  quest: "Awakening Elements",
  kingdom: "JavaScript Mountains",
  mentor: "Thunder Peak",
  difficulty: 4,
  xpReward: 190,
  nextLesson: "js-lesson-5",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter IV",
      title: "Awakening the Mountain Statues",
      mentor: "Thunder Peak",
      image: null,
      dialogue: `Look around the summit, explorer. Ancient stone statues stand silent in the snow.

For two lessons, you practiced pure logic in your head. But what good is lightning if it never strikes the ground?

The bridge between JavaScript and HTML is called the DOM—the Document Object Model.

Through the DOM, JavaScript can reach out, grab any HTML element on the page, change its text, alter its styles, and inject new life in an instant!`,
    },

    // Scene 2: Concept - What is the DOM?
    {
      type: "lesson",
      subtitle: "The Living Tree",
      title: "What is the DOM?",
      text: `When a browser loads an HTML document, it creates a live tree representation of every single tag in memory. This tree is called the DOM (Document Object Model).

In JavaScript, the entire webpage is accessible through the global object: 'document'.

To modify an element, you follow two simple steps:
1. SELECT it: Find the element in the document.
2. MODIFY it: Change its text, styles, or classes!`,
      code: `// 1. SELECT by ID or CSS selector
const heading = document.querySelector("#mountain-title");

// 2. MODIFY text content
heading.textContent = "⚡ The Summit Awakens!";

// 3. MODIFY inline styles
heading.style.color = "#facc15";`,
      tip: "`document.querySelector()` accepts ANY CSS selector, including #ids, .classes, and tag names like 'h1' or 'p'!",
      cards: [
        {
          title: "document",
          icon: "🌐",
          description: "Global entry point representing the entire HTML page.",
        },
        {
          title: "querySelector()",
          icon: "🎯",
          description: "Finds the first matching HTML element using CSS selectors.",
        },
        {
          title: "textContent",
          icon: "✏️",
          description: "Reads or updates the visible plain text inside an element.",
        },
      ],
    },

    // Scene 3: Selectors: querySelector & querySelectorAll
    {
      type: "lesson",
      subtitle: "The Hand of Thunder",
      title: "Selecting Elements with Precision",
      text: `Modern JavaScript provides two primary selection spells:

• document.querySelector('selector'): Returns the FIRST element matching the CSS selector (or null if none found).
• document.querySelectorAll('selector'): Returns a NodeList collection of ALL matching elements.`,
      code: `// Select by ID (hash #)
const hero = document.querySelector("#hero-name");

// Select by class (dot .)
const primaryButton = document.querySelector(".btn-active");

// Select all cards on the page
const allCards = document.querySelectorAll(".card");
console.log("Total cards on page: " + allCards.length);`,
      tip: "Remember your CSS selectors: use # for IDs (#my-id) and . for classes (.my-class)!",
      cards: [
        {
          title: "#id",
          icon: "🔑",
          description: "document.querySelector('#nav-bar')",
        },
        {
          title: ".class",
          icon: "🏷️",
          description: "document.querySelector('.stat-badge')",
        },
        {
          title: "querySelectorAll",
          icon: "👥",
          description: "Finds every element matching the selector.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - DOM Puppet Master Lab
    {
      type: "activity",
      activityType: "jsDomLab",
      title: "Awakening Elements: DOM Puppet Master",
      subtitle: "Hands-on Activity",
      instructions: "Awaken the Mountain Statue! Click the DOM manipulation buttons to execute 'statue.textContent = \"AWAKENED!\"' and modify 'statue.style.color' in real-time!",
      mentor: "Thunder Peak",
      kingdomId: "javascript",
    },

    // Scene 5: Interactive Quiz - textContent vs querySelector
    {
      type: "interactive",
      subtitle: "DOM Inspection",
      title: "Changing Text",
      question: "Which property updates the visible text inside an HTML element selected via querySelector?",
      options: [
        "element.textValue = 'Hello';",
        "element.textContent = 'Hello';",
        "element.htmlText = 'Hello';",
        "element.innerTextContent = 'Hello';",
      ],
      answer: 1,
      success: "Correct! 'textContent' is the standard, secure property to read or update text in a DOM node.",
      failure: "Remember: 'textContent' sets the text content of the node and its descendants.",
      explanation: "textContent gets or sets the text content of the specified node, escaping any raw HTML characters for security.",
    },

    // Scene 6: Manipulating Classes: classList
    {
      type: "lesson",
      subtitle: "Shifting Forms",
      title: "Dynamic Styles with classList",
      text: `While you can change styles directly using element.style, the professional best practice is to toggle CSS classes!

The 'classList' API lets you add, remove, and toggle classes with ease:
• element.classList.add('glowing')
• element.classList.remove('hidden')
• element.classList.toggle('active') (adds if missing, removes if present!)`,
      code: `const crystal = document.querySelector("#magic-crystal");

// Add a CSS glow class
crystal.classList.add("glowing-storm");

// Toggle on/off (perfect for dark mode or accordion tabs!)
crystal.classList.toggle("energized");`,
      tip: "`classList.toggle()` is one of the most useful methods in JavaScript: it eliminates the need to write an if/else check to see if a class is already there!",
      cards: [
        {
          title: "classList.add()",
          icon: "➕",
          description: "Adds a class without overwriting existing classes.",
        },
        {
          title: "classList.remove()",
          icon: "➖",
          description: "Removes a specific class cleanly.",
        },
        {
          title: "classList.toggle()",
          icon: "🔄",
          description: "Switches the class on/off in a single command.",
        },
      ],
    },

    // Scene 7: Choice Quiz - classList.toggle
    {
      type: "choice",
      subtitle: "Toggle Trial",
      title: "The Switch Spell",
      question: "What does element.classList.toggle('active') do if the 'active' class is ALREADY present on the element?",
      options: [
        "It duplicates the class twice.",
        "It removes the 'active' class.",
        "It throws a DOMException error.",
        "It keeps the class unchanged.",
      ],
      answer: 1,
      explanation: "classList.toggle() acts like a light switch: if the class is present, it removes it; if absent, it adds it.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Awaken the Thunder Monument",
      subtitle: "Coding Challenge",
      instructions: `Awaken the Thunder Monument with DOM manipulation!

In the script:
1. Select the element with ID 'monument':
   const el = document.querySelector('#monument');
2. Update its textContent to: '⚡ Lightning Monument Awakened!'
3. Change its text color to '#facc15':
   el.style.color = '#facc15';`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #130f07; color: white; font-family: monospace; padding: 20px; text-align: center; }
    #monument { font-size: 20px; color: #6b7280; border: 2px dashed #4b5563; padding: 20px; border-radius: 12px; }
  </style>
</head>
<body>
  <h2>Peak of Trials</h2>
  <div id="monument">Dormant Stone Monument</div>

  <script>
    // 1. Select the monument element
    const el = document.querySelector("#monument");

    // 2. Change textContent
    el.textContent = "⚡ Lightning Monument Awakened!";

    // 3. Change color to #facc15
    el.style.color = "#facc15";
    el.style.borderColor = "#facc15";
  </script>
</body>
</html>`,
      solution: `document.querySelector("#monument")`,
      hints: [
        "Select the element using document.querySelector('#monument');",
        "Set el.textContent = '⚡ Lightning Monument Awakened!';",
        "Set el.style.color = '#facc15';",
      ],
      xp: 190,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "Awakening Elements Mastered!",
      subtitle: "JS Mountains — Lesson 4",
      mentor: "Thunder Peak",
      dialogue: `By the storm—the statues rise! You have joined JavaScript logic with HTML structure.

You now possess the power of DOM manipulation: selecting elements, altering textContent, updating styles, and toggling classLists.

Only one final peak remains: Events! Teaching your webpage to listen for clicks, keystrokes, and user actions!`,
      rewards: [
        { label: "XP Earned", value: "+190 XP" },
        { label: "Title Unlocked", value: "DOM Conjurer" },
        { label: "New Skill", value: "DOM Selection & Manipulation" },
      ],
    },
  ],
};

export default jsLesson4;
