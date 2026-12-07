// =======================================================
// ⚡ JavaScript Mountains
// Lesson 5 — Events (Mountain Echoes)
// Mentor: Thunder Peak
// =======================================================

const jsLesson5 = {
  id: "js-lesson-5",
  lessonNumber: 5,
  title: "Events",
  subtitle: "Mountain Echoes",
  quest: "Mountain Echoes",
  kingdom: "JavaScript Mountains",
  mentor: "Thunder Peak",
  difficulty: 4,
  xpReward: 220,
  nextLesson: "react-lesson-1",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter V",
      title: "The Thunder Summit",
      mentor: "Thunder Peak",
      image: null,
      dialogue: `Stand at the highest summit of the JavaScript Mountains, traveler!

The winds carry echoes of every traveler who steps onto the mountain paths.

Until now, your scripts executed once and rested. But a real web application is alive—it listens patiently for the user to act.

When a user clicks a button, types on a keyboard, or scrolls the window, the browser fires an Event.

Learn to listen for these events, and your webpage will answer every touch and keystroke like lightning!`,
    },

    // Scene 2: Concept - addEventListener
    {
      type: "lesson",
      subtitle: "The Hearing Spell",
      title: "Listening with addEventListener",
      text: `To react to user actions, we attach an Event Listener to an element:
element.addEventListener(eventType, callbackFunction)

It takes two main arguments:
1. Event Type: A string name like 'click', 'input', 'keydown', or 'submit'.
2. Callback Function: The code that runs whenever that specific event occurs!`,
      code: `const strikeBtn = document.querySelector("#strike-button");

// When the user clicks the button:
strikeBtn.addEventListener("click", () => {
  console.log("⚡ BOOM! Lightning strikes!");
  document.body.style.backgroundColor = "#2e2405";
});`,
      tip: "Notice that 'click' is in quotes without 'on'! In addEventListener, use 'click', not 'onclick'.",
      cards: [
        {
          title: "Event Type",
          icon: "⚡",
          description: "'click', 'keydown', 'input', 'mouseover', 'submit'.",
        },
        {
          title: "Callback",
          icon: "🪄",
          description: "The function that executes when the trigger happens.",
        },
        {
          title: "Asynchronous",
          icon: "⏳",
          description: "Waits patiently without freezing the browser.",
        },
      ],
    },

    // Scene 3: Common Web Events
    {
      type: "lesson",
      subtitle: "The Sensory Array",
      title: "Common Web Events",
      text: `Every user action generates a specific event:

• 'click': Fires when an element is clicked or tapped on a mobile screen.
• 'input': Fires on every keystroke in a text field (perfect for live search!).
• 'keydown': Fires when a keyboard key is pressed down.
• 'mouseenter' / 'mouseleave': Fires when the mouse pointer hovers over an element.`,
      code: `const searchInput = document.querySelector("#search-box");

// Live search as the user types
searchInput.addEventListener("input", (event) => {
  const currentQuery = event.target.value;
  console.log("Searching for: " + currentQuery);
});

// Detect keyboard keys (e.g. Enter key)
window.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    console.log("Enter key was pressed!");
  }
});`,
      tip: "The callback function automatically receives an 'event' object (often named 'e'), containing details like e.target (which element triggered it) and e.key (which key was pressed)!",
      cards: [
        {
          title: "click",
          icon: "🖱️",
          description: "Button presses, links, cards, or mobile taps.",
        },
        {
          title: "input",
          icon: "⌨️",
          description: "Real-time updates as user types into forms.",
        },
        {
          title: "event.target",
          icon: "🎯",
          description: "Identifies the exact element that initiated the event.",
        },
      ],
    },

    // Scene 4: GAMIFIED ACTIVITY - Event Listener Lab
    {
      type: "activity",
      activityType: "jsEventLab",
      title: "Mountain Echoes: Event Listener",
      subtitle: "Hands-on Activity",
      instructions: "Awaken the Storm Rune Orb! Click or hover over the glowing orb on the stage to fire real 'click' and 'mouseenter' events and watch the lightning counter increment in real-time!",
      mentor: "Thunder Peak",
      kingdomId: "javascript",
    },

    // Scene 5: Interactive Quiz - addEventListener syntax
    {
      type: "interactive",
      subtitle: "Listener Verification",
      title: "Connecting the Ear",
      question: "Which code properly attaches a click listener to a button element?",
      options: [
        "button.listen('click', () => { });",
        "button.addEventListener('click', () => { });",
        "button.attachClick(() => { });",
        "button.onClickEvent = function();",
      ],
      answer: 1,
      success: "Precise! 'addEventListener' is the standard, modern DOM API method to register event listeners.",
      failure: "Remember: 'addEventListener' is the standard method name.",
      explanation: "addEventListener('click', callback) is the standard method in modern JavaScript to register event handlers.",
    },

    // Scene 6: Event Prevention: preventDefault
    {
      type: "lesson",
      subtitle: "Taming Default Behaviors",
      title: "Stopping Default Actions with preventDefault()",
      text: `Some HTML elements have built-in default behaviors:
• Forms automatically reload the entire page when submitted!
• Links automatically navigate away to new URLs.

To prevent the browser from reloading the page during a form submission (so your JavaScript can handle it smoothly with AJAX/Fetch), call:
event.preventDefault()`,
      code: `const form = document.querySelector("#quest-form");

form.addEventListener("submit", (event) => {
  // Stop the page from refreshing!
  event.preventDefault();

  console.log("Form submitted seamlessly without reloading the page!");
});`,
      tip: "Almost every modern single-page web app uses event.preventDefault() on forms to handle login, search, and comments smoothly without page reloads!",
      cards: [
        {
          title: "preventDefault()",
          icon: "🛑",
          description: "Cancels browser default behavior (like form reloads).",
        },
        {
          title: "SPA Experience",
          icon: "⚡",
          description: "Enables instant, seamless web app interactions.",
        },
        {
          title: "Form Handling",
          icon: "📝",
          description: "Validate inputs with JS before sending to server.",
        },
      ],
    },

    // Scene 7: Choice Quiz - preventDefault
    {
      type: "choice",
      subtitle: "Event Mastery",
      title: "The Reload Canceler",
      question: "What is the purpose of calling event.preventDefault() inside a form 'submit' event handler?",
      options: [
        "It deletes all data in the database.",
        "It prevents the browser from refreshing the page on submit.",
        "It closes the browser window immediately.",
        "It disables the submit button forever.",
      ],
      answer: 1,
      explanation: "event.preventDefault() prevents the default action of the form submit event, which would normally refresh or navigate the browser page.",
    },

    // Scene 8: Hands-on Challenge
    {
      type: "challenge",
      title: "Build the Thunder Click Counter",
      subtitle: "Final JS Challenge",
      instructions: `Build the Thunder Click Counter with event listeners!

In the script:
1. Declare: 'let clicks = 0;'
2. Select the button: 'const btn = document.querySelector("#charge-btn");'
3. Add a click event listener:
   btn.addEventListener("click", () => {
     clicks = clicks + 1;
     document.querySelector("#display").textContent = clicks + " Thunderbolts Charged!";
   });`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <style>
    body { background: #151108; color: #facc15; font-family: monospace; padding: 20px; text-align: center; }
    .card { background: #231c09; border: 2px solid #facc15; padding: 25px; border-radius: 12px; max-width: 400px; margin: 0 auto; }
    button { background: #facc15; color: black; border: none; padding: 12px 24px; font-weight: bold; border-radius: 8px; cursor: pointer; }
  </style>
</head>
<body>
  <div class="card">
    <h2>⚡ Thunder Generator</h2>
    <p id="display">0 Thunderbolts Charged!</p>
    <button id="charge-btn">Charge Lightning</button>
  </div>

  <script>
    let clicks = 0;
    const btn = document.querySelector("#charge-btn");
    const display = document.querySelector("#display");

    btn.addEventListener("click", () => {
      clicks = clicks + 1;
      display.textContent = clicks + " Thunderbolts Charged!";
    });
  </script>
</body>
</html>`,
      solution: `btn.addEventListener("click"`,
      hints: [
        "Use btn.addEventListener('click', () => { ... }) to listen for button clicks.",
        "Increment clicks by 1 on each click: clicks = clicks + 1;",
        "Update display.textContent with the new count.",
      ],
      xp: 220,
    },

    // Scene 9: Quest Reward
    {
      type: "reward",
      title: "JavaScript Mountains Conquered!",
      subtitle: "JS Mountains — Kingdom Complete",
      mentor: "Thunder Peak",
      dialogue: `HEAR THE MOUNTAIN ROAR! You have conquered the JavaScript Mountains!

From the first spark of memory to the roaring thunder of event-driven interaction:
• Variables, Types, const and let
• Conditions, Comparisons, and Loops
• Functions, Parameters, and Arrow Syntax
• DOM Tree Traversal and Dynamic Mutation
• Event Listeners, Inputs, and Signals

You are now a true Lord of Logic. Ahead lies the royal fortress—React Castle! Go forth and build reusable component kingdoms!`,
      rewards: [
        { label: "XP Earned", value: "+220 XP" },
        { label: "Crown Earned", value: "Lord of Logic Crown" },
        { label: "Kingdom Unlocked", value: "React Castle Ready" },
      ],
    },
  ],
};

export default jsLesson5;
