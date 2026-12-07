// =======================================================
// 🌳 HTML Forest
// Lesson 3 — Links, Images & Tables (Explorer's Journal)
// =======================================================

const htmlLesson3 = {
  id: "html-lesson-3",
  lessonNumber: 3,
  title: "Links, Images & Tables",
  subtitle: "Explorer's Journal",
  quest: "Explorer's Journal",
  kingdom: "HTML Forest",
  mentor: "Elder Oak",
  difficulty: 2,
  xpReward: 140,
  nextLesson: "html-lesson-4",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter III",
      title: "The Archivist's Call",
      mentor: "Elder Oak",
      image: null,
      dialogue: `Look closely at this worn leather-bound book, Explorer.

It is the Explorer's Journal.

For centuries, travelers documented pathways connecting kingdom to kingdom (hyperlinks), captured breathtaking vistas (images), and cataloged relics into organized grids (tables).

Without links, websites are isolated islands. Without images, pages are barren. Without tables, information is chaos.

Today, you will learn to connect the web and restore the Ancient Map Archive.`,
    },

    // Scene 2: Hyperlinks
    {
      type: "lesson",
      subtitle: "Connecting the Realm",
      title: "Hyperlinks: The Magic of <a>",
      text: `A hyperlink (or link) connects one webpage to another. In HTML, links are created using the anchor tag: <a>.

The most critical part of an anchor tag is the href attribute (Hypertext Reference), which specifies the destination URL.`,
      code: `<a href="https://webquest.dev">Visit the WebQuest Citadel</a>

<!-- Opening in a new browser tab -->
<a href="https://webquest.dev/map" target="_blank">Open World Map</a>`,
      tip: "The text between <a> and </a> is the clickable link text that visitors see on their screen.",
      cards: [
        {
          title: "<a>",
          icon: "🔗",
          description: "Anchor tag: wraps the clickable text or image.",
        },
        {
          title: "href=\"...\"",
          icon: "🎯",
          description: "Specifies where the link points to.",
        },
        {
          title: "target=\"_blank\"",
          icon: "↗️",
          description: "Opens the link in a fresh, new browser tab.",
        },
      ],
    },

    // Scene 3: Relative vs Absolute Links
    {
      type: "lesson",
      subtitle: "Pathways Across the Web",
      title: "Absolute vs Relative Paths",
      text: `Links take two distinct forms depending on where you are traveling:

1. Absolute Links: Complete web addresses that include the protocol (https://). Used when pointing to external websites.
2. Relative Links: Internal paths that point to other pages on your own website (e.g., about.html, /kingdoms/css).`,
      code: `<!-- Absolute Link (Leaves your website) -->
<a href="https://wikipedia.org">Read Ancient Encyclopedia</a>

<!-- Relative Link (Stays on your website) -->
<a href="inventory.html">View My Backpack</a>
<a href="../forest/elder-oak.html">Return to Elder Oak</a>`,
      tip: "Use relative paths for your own website's pages. If your domain name changes in the future, relative links won't break!",
    },

    // Scene 4: Interactive Path Test
    {
      type: "choice",
      subtitle: "Pathfinding Check",
      title: "Recognize the Link Type",
      question: "Which of the following href values represents an ABSOLUTE URL?",
      options: [
        "href=\"profile.html\"",
        "href=\"/images/forest-map.png\"",
        "href=\"https://developer.mozilla.org\"",
        "href=\"../scrolls/chapter1.html\"",
      ],
      answer: 2,
      explanation: "Absolute links start with a full protocol like https:// or http://, pointing to an exact address anywhere on the internet.",
    },

    // Scene 5: Images & Attributes
    {
      type: "lesson",
      subtitle: "Visual Wonders",
      title: "Displaying Images with <img>",
      text: `Webpages come alive with imagery. In HTML, you embed pictures using the <img> tag.

Notice two crucial facts about <img>:
1. It is an empty/self-closing element—it does not have a closing </img> tag!
2. It requires two primary attributes:
   • src (source): The path or URL to the image file.
   • alt (alternative text): A description of the image for screen readers and in case the image fails to load.`,
      code: `<img src="forest-map.png" alt="Ancient hand-drawn map of HTML Forest" width="400">

<!-- An image wrapped inside a link! -->
<a href="forest.html">
  <img src="grove.jpg" alt="Elder Oak's Grove" width="200">
</a>`,
      tip: "Never skip the alt attribute! Accessibility matters: blind and visually impaired adventurers rely on screen readers reading the alt description out loud.",
    },

    // Scene 6: Interactive Image Attributes Trial
    {
      type: "interactive",
      subtitle: "Visual Verification",
      title: "Image Attributes Inspection",
      question: "Why is the alt attribute considered essential for all HTML images?",
      options: [
        "It makes the image load twice as fast.",
        "It describes the image for screen readers and when images fail to load.",
        "It adds colorful decorative borders around the image.",
        "It automatically resizes the image to fit mobile screens.",
      ],
      answer: 1,
      success: "Crucial knowledge! The alt attribute provides vital accessibility and fallback descriptions.",
      failure: "The alt attribute is all about accessibility and fallback text description.",
      explanation: "alt text ensures screen readers can narrate visual content and displays fallback text if an image file is lost or slow to download.",
    },

    // Scene 6.5: Interactive Activity: Explorer's Portal Lab
    {
      type: "activity",
      activityType: "mediaLinkLab",
      title: "Explorer's Media & Portal Lab",
      subtitle: "Hands-on Activity",
      instructions: "Inspect images and test hyperlinks! Pick an image source (Forest, River, Mountain), check the alt description attribute, and click the hyperlink portal to test interactive navigation!",
      mentor: "Elder Oak",
      kingdomId: "html",
    },

    // Scene 7: Tables Foundation
    {
      type: "lesson",
      subtitle: "Grids of the Archives",
      title: "Organizing Data with <table>",
      text: `When data needs to be structured in rows and columns, HTML provides the <table> element.

A table is built layer by layer:
• <table>: The container.
• <tr>: Table Row (each horizontal row).
• <th>: Table Header cell (bold and centered by default).
• <td>: Table Data cell (standard content cell).`,
      code: `<table border="1">
  <tr>
    <th>Relic Name</th>
    <th>Power Level</th>
    <th>Rarity</th>
  </tr>
  <tr>
    <td>Oak Staff</td>
    <td>85</td>
    <td>Rare</td>
  </tr>
  <tr>
    <td>Scroll of Structure</td>
    <td>120</td>
    <td>Legendary</td>
  </tr>
</table>`,
      tip: "<tr> always wraps the cells! <th> is used in header rows, while <td> is used in standard content rows.",
      cards: [
        {
          title: "<tr>",
          icon: "↔️",
          description: "Table Row: Represents a horizontal line of data.",
        },
        {
          title: "<th>",
          icon: "🏷️",
          description: "Table Header: Bold header cell defining a column.",
        },
        {
          title: "<td>",
          icon: "📦",
          description: "Table Data: Regular cell holding your numbers or text.",
        },
      ],
    },

    // Scene 8: Thead, Tbody and Semantic Tables
    {
      type: "lesson",
      subtitle: "Semantic Table Architecture",
      title: "<thead> and <tbody>",
      text: `For clean structure, professional developers divide tables into header and body sections:

• <thead>: Holds the header row(s).
• <tbody>: Holds the data rows.`,
      code: `<table>
  <thead>
    <tr>
      <th>Kingdom</th>
      <th>Element</th>
      <th>Mentor</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML Forest</td>
      <td>Structure</td>
      <td>Elder Oak</td>
    </tr>
    <tr>
      <td>CSS River</td>
      <td>Styling</td>
      <td>River Sprite</td>
    </tr>
  </tbody>
</table>`,
      tip: "Structuring with <thead> and <tbody> makes long data tables easier to style and print cleanly.",
    },

    // Scene 9: Coding Challenge - Explorer's Journal & Archive
    {
      type: "challenge",
      subtitle: "Coding Challenge",
      title: "Restore the Ancient Map Archive",
      instructions: `Elder Oak has asked you to rebuild the Explorer's Journal page!

Your page must include:
1. An <h1> heading: "Explorer's Journal"
2. An <a> link with href="https://webquest.dev" and text: "Return to Citadel"
3. An <img> tag with src="forest-map.png" and an alt attribute: "Map of the Realm"
4. A <table> containing:
   - A header row (<tr>) with two <th> headers: "Location" and "Danger Level"
   - A data row (<tr>) with two <td> cells: "Elder Grove" and "Safe"
   - A second data row (<tr>) with two <td> cells: "Shadow Thicket" and "Hazardous"`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Explorer's Journal</title>
</head>
<body>

  <!-- 1. h1: Explorer's Journal -->

  <!-- 2. a link pointing to https://webquest.dev -->

  <!-- 3. img tag with src and alt -->

  <!-- 4. table with 1 header row and 2 data rows -->

</body>
</html>`,
      solution: `<!DOCTYPE html>
<html>
<head>
  <title>Explorer's Journal</title>
</head>
<body>

  <h1>Explorer's Journal</h1>

  <p>
    <a href="https://webquest.dev">Return to Citadel</a>
  </p>

  <img src="forest-map.png" alt="Map of the Realm" width="300">

  <table border="1">
    <tr>
      <th>Location</th>
      <th>Danger Level</th>
    </tr>
    <tr>
      <td>Elder Grove</td>
      <td>Safe</td>
    </tr>
    <tr>
      <td>Shadow Thicket</td>
      <td>Hazardous</td>
    </tr>
  </table>

</body>
</html>`,
      hints: [
        "Create the link with <a href=\"https://webquest.dev\">Return to Citadel</a>.",
        "Images use <img src=\"forest-map.png\" alt=\"Map of the Realm\"> (no closing tag!).",
        "Inside the <table>, create each row with <tr>.",
        "Headers use <th>Location</th>, regular cells use <td>Safe</td>.",
      ],
      xp: 140,
      reward: "Cartographer's Compass",
    },

    // Scene 10: Reward Slide
    {
      type: "reward",
      title: "Journal Restored & Connected!",
      subtitle: "Lesson 3 Complete",
      mentor: "Elder Oak",
      dialogue: `Marvelous work!

The Ancient Map Archive is once again linked to distant lands. Your images bring the world to life, and your tables organize the secrets of the realm into crystal-clear order.

Next, a mysterious gate known as the Messenger's Portal awaits. You must learn how to gather input from travelers using HTML Forms!`,
      rewards: [
        "🧭 Cartographer's Compass Badge",
        "⭐ +140 XP",
        "🌳 Lesson 4 Unlocked",
        "🗺️ Map Archive Restored",
      ],
      nextLesson: "html-lesson-4",
    },
  ],
};

export default htmlLesson3;
