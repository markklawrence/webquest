// =======================================================
// 🌳 HTML Forest
// Lesson 4 — Forms (Messenger's Portal)
// =======================================================

const htmlLesson4 = {
  id: "html-lesson-4",
  lessonNumber: 4,
  title: "Forms",
  subtitle: "Messenger's Portal",
  quest: "Messenger's Portal",
  kingdom: "HTML Forest",
  mentor: "Elder Oak",
  difficulty: 2,
  xpReward: 170,
  nextLesson: "html-lesson-5",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter IV",
      title: "The Sealed Gateway",
      mentor: "Elder Oak",
      image: null,
      dialogue: `Halt, Explorer. Before you lies the Messenger's Portal.

This ancient gate cannot be opened with a simple click. It requires data from those who wish to pass through.

Name. Guild Rank. Secret Rune Password. Class choice.

In the digital world, websites collect information through HTML Forms: search bars, login screens, message boxes, and checkout orders.

Without forms, the web would be a one-way mirror. With forms, users talk back.

Learn the art of inputs, and open the Messenger Portal.`,
    },

    // Scene 2: The <form> Container & <input>
    {
      type: "lesson",
      subtitle: "The Gateway Shell",
      title: "The <form> and <input> Elements",
      text: `Every input field belongs inside a <form> container.

The <input> tag is the chameleon of HTML. By changing its type attribute, it transforms into text boxes, passwords, checkboxes, numbers, and more!

Notice that <input> is a self-closing element with no closing tag.`,
      code: `<form action="/submit-quest" method="POST">
  <!-- Standard text input -->
  <input type="text" placeholder="Enter your hero name">

  <!-- Password input (masks characters) -->
  <input type="password" placeholder="Secret Portal Rune">

  <!-- Submit button -->
  <button type="submit">Send Message</button>
</form>`,
      tip: "The placeholder attribute displays light grey temporary hint text that disappears when the user begins typing.",
      cards: [
        {
          title: "<form>",
          icon: "🚪",
          description: "Wraps all inputs and defines where submitted data is sent.",
        },
        {
          title: "type=\"text\"",
          icon: "✍️",
          description: "A standard single-line text entry box.",
        },
        {
          title: "type=\"password\"",
          icon: "🔒",
          description: "Masks entered characters with bullets for security.",
        },
      ],
    },

    // Scene 3: Labels and Accessibility
    {
      type: "lesson",
      subtitle: "Names and Connections",
      title: "The Mighty <label> and 'id'",
      text: `Never leave an input floating alone without a <label>!

A <label> tells users what each field is for.

When you link a <label for="hero-name"> to an <input id="hero-name">, clicking on the label text will automatically focus the input field!`,
      code: `<label for="adventurer-name">Adventurer Name:</label>
<input type="text" id="adventurer-name" name="heroName" required>

<label for="adventurer-email">Messenger Raven Email:</label>
<input type="email" id="adventurer-email" name="email" required>`,
      tip: "The 'required' attribute prevents users from submitting empty forms! The browser will display a warning automatically.",
    },

    // Scene 4: Interactive Label Check
    {
      type: "choice",
      subtitle: "Portal Rune Trial",
      title: "Connecting Labels and Inputs",
      question: "Which attribute on an <input> tag must match the 'for' attribute on its corresponding <label>?",
      options: [
        "name",
        "type",
        "id",
        "placeholder",
      ],
      answer: 2,
      explanation: "A label's 'for' attribute must match the input's 'id' attribute to bind them together for accessibility and click-focusing.",
    },

    // Scene 5: Textarea and Dropdowns
    {
      type: "lesson",
      subtitle: "Expanded Scrolls",
      title: "Multi-line <textarea> & Dropdown <select>",
      text: `Not all inputs fit in a single line:

1. <textarea>: Creates a multi-line resizable text box for long messages or quest logs.
2. <select> with <option>: Creates a drop-down menu so users can pick from a list of predefined choices.`,
      code: `<!-- Dropdown list -->
<label for="class-choice">Choose Your Class:</label>
<select id="class-choice" name="characterClass">
  <option value="mage">Forest Mage</option>
  <option value="ranger">Moss Ranger</option>
  <option value="warrior">Oak Guardian</option>
</select>

<!-- Multi-line text -->
<label for="quest-notes">Quest Log:</label>
<textarea id="quest-notes" name="notes" rows="4" placeholder="Detail your discoveries here..."></textarea>`,
      tip: "<textarea> has an opening AND closing tag: <textarea>default text</textarea>, unlike single-line <input>.",
    },

    // Scene 6: Checkboxes and Radio Buttons
    {
      type: "lesson",
      subtitle: "Binary Choices",
      title: "Checkboxes & Radio Buttons",
      text: `When giving users choices:

• Checkboxes (type="checkbox"): Let users select MULTIPLE options (e.g. skills known).
• Radio Buttons (type="radio"): Let users choose ONLY ONE option from a group.

For radio buttons to work as a single-choice group, they MUST share the exact same 'name' attribute!`,
      code: `<!-- Checkboxes (Pick any number) -->
<input type="checkbox" id="herbology" name="skills" value="herbs">
<label for="herbology">Herbology Knowledge</label>

<!-- Radio Buttons (Pick ONLY ONE) -->
<p>Choose Companion:</p>
<input type="radio" id="owl" name="companion" value="owl">
<label for="owl">Forest Owl</label>

<input type="radio" id="fox" name="companion" value="fox">
<label for="fox">Silver Fox</label>`,
      tip: "If radio buttons don't share the same 'name', the browser won't know they are in the same group, and users could accidentally select all of them!",
    },

    // Scene 7: Interactive Radio Group Trial
    {
      type: "interactive",
      subtitle: "Portal Gate Check",
      title: "The Radio Button Secret",
      question: "What makes multiple radio buttons mutually exclusive so that only ONE can be selected at a time?",
      options: [
        "They must have the same 'id' attribute.",
        "They must share the exact same 'name' attribute.",
        "They must be wrapped in separate <div> tags.",
        "They must have the 'checked' attribute on all of them.",
      ],
      answer: 1,
      success: "Brilliant! Sharing the same 'name' groups radio buttons together.",
      failure: "Radio buttons require matching 'name' attributes to form a single-choice group.",
      explanation: "Browsers group radio buttons by their 'name' attribute. Only one button in a named group can be active at once.",
    },

    // Scene 7.5: Interactive Activity: Form Builder Lab
    {
      type: "activity",
      activityType: "formBuilderLab",
      title: "Messenger's Dispatch Portal",
      subtitle: "Hands-on Activity",
      instructions: "Construct an interactive dispatch form! Type your adventurer name into the text input, toggle the Forest Pledge checkbox, and click 'Dispatch Form Message' to test interactive form delivery in real time!",
      mentor: "Elder Oak",
      kingdomId: "html",
    },

    // Scene 8: Coding Challenge - Guild Registration Form
    {
      type: "challenge",
      subtitle: "Coding Challenge",
      title: "Build the Guild Registration Form",
      instructions: `The Messenger Portal is waiting for your credentials!

Build a complete HTML form with:
1. A <form> container.
2. A text input for Adventurer Name with an <input type="text"> and placeholder="Your Name".
3. A dropdown (<select>) for Guild Rank with at least two <option> tags:
   - "Novice"
   - "Apprentice"
4. A checkbox (<input type="checkbox">) with a label: "I accept the Forest Oath".
5. A submit button (<button type="submit">) with the text: "Open Portal".`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Messenger's Portal</title>
</head>
<body>

  <h1>Guild Registration Form</h1>

  <!-- Build your form below -->
  <form>

    <!-- 1. Text input for Name -->

    <!-- 2. Select dropdown with 2 options -->

    <!-- 3. Checkbox with Forest Oath -->

    <!-- 4. Submit button -->

  </form>

</body>
</html>`,
      solution: `<!DOCTYPE html>
<html>
<head>
  <title>Messenger's Portal</title>
</head>
<body>

  <h1>Guild Registration Form</h1>

  <form action="/portal" method="POST">
    <p>
      <label for="name">Adventurer Name:</label>
      <input type="text" id="name" name="name" placeholder="Your Name" required>
    </p>

    <p>
      <label for="rank">Guild Rank:</label>
      <select id="rank" name="rank">
        <option value="novice">Novice</option>
        <option value="apprentice">Apprentice</option>
      </select>
    </p>

    <p>
      <input type="checkbox" id="oath" name="oath" required>
      <label for="oath">I accept the Forest Oath</label>
    </p>

    <p>
      <button type="submit">Open Portal</button>
    </p>
  </form>

</body>
</html>`,
      hints: [
        "Wrap everything between <form> and </form>.",
        "Text input: <input type=\"text\" placeholder=\"Your Name\">.",
        "Dropdown menu: <select><option>Novice</option><option>Apprentice</option></select>.",
        "Checkbox: <input type=\"checkbox\">.",
        "Button: <button type=\"submit\">Open Portal</button>.",
      ],
      xp: 170,
      reward: "Key of the Portal",
    },

    // Scene 9: Reward Slide
    {
      type: "reward",
      title: "The Messenger's Portal Unsealed!",
      subtitle: "Lesson 4 Complete",
      mentor: "Elder Oak",
      dialogue: `The ground trembles as the emerald runes flare to life!

With your mastery of forms, labels, inputs, dropdowns and buttons, the Messenger's Portal swings open wide.

Now travelers across the world can communicate, send quest requests, and register their achievements.

Only one trial remains in the HTML Forest: The Temple of Structure. Prepare to learn Semantic HTML and achieve full mastery!`,
      rewards: [
        "🗝️ Key of the Portal Badge",
        "⭐ +170 XP",
        "🌳 Lesson 5 (Final Boss) Unlocked",
        "🌀 Messenger Portal Opened",
      ],
      nextLesson: "html-lesson-5",
    },
  ],
};

export default htmlLesson4;
