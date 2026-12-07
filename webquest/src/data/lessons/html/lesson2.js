// =======================================================
// 🌳 HTML Forest
// Lesson 2 — Text & Lists (Voices of the Forest)
// =======================================================

const htmlLesson2 = {
  id: "html-lesson-2",
  lessonNumber: 2,
  title: "Text & Lists",
  subtitle: "Voices of the Forest",
  quest: "Voices of the Forest",
  kingdom: "HTML Forest",
  mentor: "Elder Oak",
  difficulty: 1,
  xpReward: 120,
  nextLesson: "html-lesson-3",
  content: [
    // Scene 1: Story Intro
    {
      type: "story",
      chapter: "Chapter II",
      title: "The Whispering Canopy",
      mentor: "Elder Oak",
      image: null,
      dialogue: `Well done on awakening the Ancient Scroll, young adventurer.

Now, take a deep breath and listen.

The forest has many voices—the rustle of the leaves, the roar of the waterfall, the quiet chirping of the insects.

On the web, content is also told in many voices: grand headings, humble paragraphs, bulleted inventories, and numbered quest steps.

Today, you shall master the art of writing text and lists in HTML.`,
    },

    // Scene 2: Headings (h1 - h6)
    {
      type: "lesson",
      subtitle: "Hierarchy of Voices",
      title: "Headings: From Thunder to Whispers",
      text: `HTML provides six levels of headings, from <h1> to <h6>.

<h1> is the most important heading on a page—like the title of an epic quest.
<h6> is the smallest heading—like a quiet footnote.

Always organize your headings in a logical hierarchy. Never skip from <h1> straight to <h4> just to change the font size!`,
      code: `<h1>Realm of Eldoria (Grand Quest Title)</h1>
<h2>The Whispering Forest (Region Title)</h2>
<h3>Elder Oak's Grove (Location)</h3>
<h4>Daily Gatherings (Topic)</h4>
<h5>Notice Notes (Subtopic)</h5>
<h6>Archived Lore (Small Note)</h6>`,
      tip: "Use only ONE <h1> per page. It acts as the primary title of your webpage for both visitors and search engines.",
      cards: [
        {
          title: "<h1>",
          icon: "👑",
          description: "Primary Page Title — most important.",
        },
        {
          title: "<h2> & <h3>",
          icon: "📜",
          description: "Major Sections and Subsections.",
        },
        {
          title: "<h4> to <h6>",
          icon: "🍃",
          description: "Minor Topics and specialized subheadings.",
        },
      ],
    },

    // Scene 3: Interactive Headings Trial
    {
      type: "interactive",
      subtitle: "Trial of the Canopy",
      title: "Rank the Heading Importance",
      question: "Which heading tag represents the HIGHEST level of importance in an HTML document?",
      options: [
        "<h6>",
        "<header>",
        "<h1>",
        "<head>",
      ],
      answer: 2,
      success: "Correct! <h1> holds the highest rank and represents the main heading of the page.",
      failure: "Remember: Headings run from 1 (highest) to 6 (lowest). <head> and <header> are not heading text tags.",
      explanation: "Heading tags range from <h1> (highest importance, largest font) down to <h6> (lowest importance).",
    },

    // Scene 4: Paragraphs and Line Breaks
    {
      type: "lesson",
      subtitle: "Flow of Text",
      title: "Paragraphs <p> & Line Breaks <br>",
      text: `Normal body text is wrapped inside the paragraph tag: <p>.

Browsers automatically add empty space above and below each paragraph.

If you ever need to start a new line WITHOUT creating an entirely new paragraph, use the empty tag: <br>.`,
      code: `<p>Elder Oak rested his branches in the morning sunlight.</p>

<p>He spoke to the apprentice:<br>
"The journey ahead is long,<br>
yet knowledge shall be your lantern."</p>`,
      tip: "<br> is an empty element. It does not take a closing tag.",
      cards: [
        {
          title: "<p>...</p>",
          icon: "📄",
          description: "Creates an isolated block of paragraph text.",
        },
        {
          title: "<br>",
          icon: "↵",
          description: "Forces a line break inside a paragraph.",
        },
        {
          title: "<hr>",
          icon: "➖",
          description: "Draws a thematic divider line between sections.",
        },
      ],
    },

    // Scene 5: Formatting: Bold, Italic & Comments
    {
      type: "lesson",
      subtitle: "Enchanting Text",
      title: "Emphasis, Strong Words & Hidden Notes",
      text: `HTML lets you emphasize words to give them special meaning:

• <strong>: Marks text with strong importance (rendered as bold).
• <em>: Emphasizes text (rendered as italic).
• <!-- comment -->: Secret notes for developers. Browsers never display comments on the screen!`,
      code: `<p>Beware of the <strong>Shadow Wolf</strong> in the deep thicket!</p>

<p>You must tread <em>silently</em> across the moss.</p>

<!-- Note for apprentice: The secret treasure is beneath the oak root -->`,
      tip: "Use <strong> for genuine importance, not just cosmetic decoration. Screen readers for visually impaired users change their voice tone for strong words!",
    },

    // Scene 6: Interactive Emphasis Check
    {
      type: "choice",
      subtitle: "Observation Test",
      title: "The Scribe's Secret Note",
      question: "Which line of code will be COMPLETELY INVISIBLE to regular visitors viewing the webpage?",
      options: [
        "<em>Secret path ahead</em>",
        "<!-- Gather 3 glowing mushrooms -->",
        "<p>Hidden treasure</p>",
        "<strong>Do not enter</strong>",
      ],
      answer: 1,
      explanation: "Comments enclosed between <!-- and --> are ignored by the browser renderer and only visible in source code.",
    },

    // Scene 7: Lists: Unordered & Ordered
    {
      type: "lesson",
      subtitle: "Forest Inventories",
      title: "Unordered <ul> & Ordered <ol> Lists",
      text: `Every adventurer carries items and follows quest steps. HTML gives you two main list types:

1. Unordered Lists (<ul>): Creates bullet points (•) where order doesn't matter (like potion ingredients).
2. Ordered Lists (<ol>): Creates numbered items (1, 2, 3...) where sequence matters (like crafting steps).

Inside both lists, each individual entry is created with a list item tag: <li>.`,
      code: `<h3>Explorer's Backpack (Unordered)</h3>
<ul>
  <li>Lantern</li>
  <li>Ancient Map</li>
  <li>Healing Salve</li>
</ul>

<h3>Spellcasting Steps (Ordered)</h3>
<ol>
  <li>Chant the ancient word.</li>
  <li>Wave the staff clockwise.</li>
  <li>Cast the light spell.</li>
</ol>`,
      tip: "Remember the mnemonic: <ul> = Unordered List, <ol> = Ordered List, <li> = List Item.",
      cards: [
        {
          title: "<ul>",
          icon: "•",
          description: "Bullet-pointed collection where order does not matter.",
        },
        {
          title: "<ol>",
          icon: "1.",
          description: "Numbered collection where sequence is crucial.",
        },
        {
          title: "<li>",
          icon: "📦",
          description: "List Item: The child tag that holds each item.",
        },
      ],
    },

    // Scene 7.5: Interactive Activity: List Builder Lab
    {
      type: "activity",
      activityType: "listBuilderLab",
      title: "Forest Scribe Inventory Workbench",
      subtitle: "Hands-on Activity",
      instructions: "Manage the Adventurer's Backpack! Switch between <ul> (bullet points) and <ol> (numbered sequence), and click '+ Add Item <li>' to watch items appear in the backpack in real-time!",
      mentor: "Elder Oak",
      kingdomId: "html",
    },

    // Scene 8: Nested Lists
    {
      type: "lesson",
      subtitle: "Deep Organization",
      title: "Lists Inside Lists (Nesting)",
      text: `You can place a list inside another list item. This is called a nested list.

Notice how the inner <ul> is placed INSIDE the <li> tag of its parent!`,
      code: `<ul>
  <li>Potions
    <ul>
      <li>Mana Elixir</li>
      <li>Health Draught</li>
    </ul>
  </li>
  <li>Equipment
    <ul>
      <li>Bronze Shield</li>
      <li>Iron Dagger</li>
    </ul>
  </li>
</ul>`,
      tip: "Always close the inner list BEFORE closing the parent <li> item.",
    },

    // Scene 9: Interactive Observation - List Structure
    {
      type: "interactive",
      subtitle: "Trial of the Scribe",
      title: "Find the Valid List Items",
      question: "Which of the following elements MUST be used directly inside <ul> or <ol> to define an item?",
      options: [
        "<item>",
        "<bullet>",
        "<li>",
        "<list>",
      ],
      answer: 2,
      success: "Well done! <li> (List Item) is the only tag allowed directly inside <ul> and <ol>.",
      failure: "Remember: HTML uses <li> for List Items. Tags like <item> or <bullet> do not exist in HTML.",
      explanation: "Both <ul> and <ol> expect <li> elements as their direct children.",
    },

    // Scene 10: Coding Challenge - Notice Board
    {
      type: "challenge",
      subtitle: "Coding Challenge",
      title: "Rebuild the Forest Notice Board",
      instructions: `The Forest Notice Board has been scattered by the wind!

Build a complete HTML notice board that includes:
1. An <h1> heading: "Forest Guild Notice Board"
2. An <h2> heading: "Active Quests"
3. An ordered list (<ol>) with 3 numbered quests using <li>:
   - "Find Elder Oak's Acorn"
   - "Patrol the Riverbank"
   - "Collect Luminescent Herbs"
4. An <h2> heading: "Required Equipment"
5. An unordered list (<ul>) with at least 2 bullet points using <li>:
   - "Wooden Shield"
   - "Torch"`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Forest Notice Board</title>
</head>
<body>

  <!-- 1. Add your h1 title here -->

  <!-- 2. Add an h2: Active Quests -->

  <!-- 3. Add an ol with 3 quests inside li tags -->

  <!-- 4. Add an h2: Required Equipment -->

  <!-- 5. Add an ul with at least 2 items inside li tags -->

</body>
</html>`,
      solution: `<!DOCTYPE html>
<html>
<head>
  <title>Forest Notice Board</title>
</head>
<body>

  <h1>Forest Guild Notice Board</h1>

  <h2>Active Quests</h2>
  <ol>
    <li>Find Elder Oak's Acorn</li>
    <li>Patrol the Riverbank</li>
    <li>Collect Luminescent Herbs</li>
  </ol>

  <h2>Required Equipment</h2>
  <ul>
    <li>Wooden Shield</li>
    <li>Torch</li>
  </ul>

</body>
</html>`,
      hints: [
        "Wrap the main heading in <h1>Forest Guild Notice Board</h1>.",
        "Use <ol> and </ol> for the numbered Active Quests.",
        "Use <ul> and </ul> for the bulleted Required Equipment.",
        "Each quest and item must be placed inside <li> and </li>.",
      ],
      xp: 120,
      reward: "Forest Scribe Quill",
    },

    // Scene 11: Reward Slide
    {
      type: "reward",
      title: "Voices of the Forest Mastered!",
      subtitle: "Lesson 2 Complete",
      mentor: "Elder Oak",
      dialogue: `Outstanding craftsmanship, Scribe!

The Forest Notice Board stands tall once again. Every adventurer can now read the quests clearly, structured with headings, paragraphs, and well-ordered lists.

Your words carry real weight across the realm. Prepare yourself—next lies the Explorer's Journal, where links, images and tables will bring our world into full view!`,
      rewards: [
        "🪶 Forest Scribe Quill Badge",
        "⭐ +120 XP",
        "🌳 Lesson 3 Unlocked",
        "📜 Forest Notice Board Restored",
      ],
      nextLesson: "html-lesson-3",
    },
  ],
};

export default htmlLesson2;
