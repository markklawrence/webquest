// =======================================================
// 🌳 HTML Forest
// Lesson 5 — Semantic HTML (Temple of Structure)
// Final Boss Quest of the HTML Forest
// =======================================================

const htmlLesson5 = {
  id: "html-lesson-5",
  lessonNumber: 5,
  title: "Semantic HTML",
  subtitle: "Temple of Structure",
  quest: "Temple of Structure",
  kingdom: "HTML Forest",
  mentor: "Elder Oak",
  difficulty: 3,
  xpReward: 200,
  nextLesson: "css-lesson-1",
  content: [
    // Scene 1: Story Intro - Final Boss Prelude
    {
      type: "story",
      chapter: "Chapter V (Final Trial)",
      title: "The Ancient Temple Awaits",
      mentor: "Elder Oak",
      image: null,
      dialogue: `Look ahead, Explorer.

At the heart of the ancient forest stands the Temple of Structure.

Long ago, clumsy builders made entire temples out of identical, meaningless stones—using only <div> tags for everything, with no meaning or soul. When tremors came, search engines and screen readers were blind, unable to tell a roof from a floor.

The ancients knew better. They used Semantic Stones: <header>, <nav>, <main>, <section>, <article>, <aside>, and <footer>.

In HTML, 'semantic' means 'meaningful'. A semantic tag explains its purpose to both the browser and the human developer.

Rebuild the Temple of Structure, and claim the Forest Crown!`,
    },

    // Scene 2: Why Semantic HTML Matters
    {
      type: "lesson",
      subtitle: "Meaning Over Chaos",
      title: "The Power of Semantic Tags",
      text: `Before semantic HTML, developers used generic <div> tags for everything:
<div id="header">, <div id="nav">, <div id="footer">...

HTML5 introduced dedicated semantic tags that bring crystal-clear meaning:
1. Accessibility: Screen readers can jump straight to navigation or main content for visually impaired users.
2. SEO (Search Engine Optimization): Search engines understand which content is primary and which is secondary.
3. Clean Code: Teammates can instantly read and understand the blueprint.`,
      code: `<!-- Non-semantic (Old & Meaningless) -->
<div class="header"><h1>WebQuest</h1></div>
<div class="menu"><a href="#">Home</a></div>
<div class="content"><p>Story</p></div>

<!-- Semantic HTML5 (Modern & Meaningful) -->
<header><h1>WebQuest</h1></header>
<nav><a href="#">Home</a></nav>
<main><p>Story</p></main>`,
      tip: "A <div> has zero semantic meaning—it is merely a blank styling box. Use semantic tags whenever meaningful content is involved!",
      cards: [
        {
          title: "Screen Readers",
          icon: "🔊",
          description: "Help impaired users navigate directly to main content.",
        },
        {
          title: "Search Engines",
          icon: "🔍",
          description: "Search bots index articles and headers with priority.",
        },
        {
          title: "Clean Teamwork",
          icon: "🤝",
          description: "Readable code structure for all developers.",
        },
      ],
    },

    // Scene 3: The Seven Pillars of Semantics
    {
      type: "lesson",
      subtitle: "The Sacred Architecture",
      title: "The Core Semantic Landmarks",
      text: `Every modern webpage is organized into landmark regions:

• <header>: Introductory content or logo at the top.
• <nav>: Contains navigation links.
• <main>: The primary, unique content of this specific webpage (only ONE per page!).
• <section>: A thematic grouping of content with its own heading.
• <article>: A self-contained piece of content that could stand alone (like a blog post or news story).
• <aside>: Sidebar content related tangentially to main (like glossary or tips).
• <footer>: The bottom section containing copyright, author, and legal links.`,
      code: `<header>
  <h1>The Temple Archives</h1>
</header>

<nav>
  <a href="#history">History</a>
  <a href="#scrolls">Scrolls</a>
</nav>

<main>
  <section id="history">
    <h2>Origins of the Forest</h2>
    <p>Written in the third age...</p>
  </section>

  <article>
    <h2>Legend of the First Tree</h2>
    <p>The seed that began the web...</p>
  </article>

  <aside>
    <h3>Explorer Tip</h3>
    <p>Always drink clean river water.</p>
  </aside>
</main>

<footer>
  <p>© 2026 WebQuest Realm. All rights reserved.</p>
</footer>`,
      tip: "There should only ever be ONE <main> element per webpage! It represents the unique core content of that specific page.",
    },

    // Scene 4: Interactive Landmark Matching
    {
      type: "interactive",
      subtitle: "Landmark Inspection",
      title: "Choose the Proper Semantic Landmark",
      question: "Which semantic element is specifically intended to hold primary website navigation links?",
      options: [
        "<links>",
        "<nav>",
        "<menu-bar>",
        "<header>",
      ],
      answer: 1,
      success: "Correct! <nav> (navigation) is the standard landmark for navigation links.",
      failure: "Remember: HTML uses <nav> for site navigation links.",
      explanation: "<nav> tells screen readers and search bots: 'Here are the important navigation links for moving around this website.'",
    },

    // Scene 4.5: Interactive Activity: Temple Semantic Blueprint Lab
    {
      type: "activity",
      activityType: "semanticBuilderLab",
      title: "Temple Semantic Architecture Blueprint",
      subtitle: "Hands-on Activity",
      instructions: "Construct the sacred temple blueprint! Toggle semantic landmarks (<header>, <main>, <footer>) to organize the page structure and observe how semantic HTML creates accessible page layouts!",
      mentor: "Elder Oak",
      kingdomId: "html",
    },

    // Scene 5: Article vs Section
    {
      type: "lesson",
      subtitle: "Subtle Distinctions",
      title: "<article> vs <section>",
      text: `One of the most common questions in web development: When to use <article> vs <section>?

• <article>: An independent, self-contained piece of work. If you pulled it out of the website and published it on a newsletter, it would still make complete sense on its own.
• <section>: A chapter or thematic division within a larger page. It represents a piece of a larger puzzle.`,
      code: `<!-- An independent story card -->
<article>
  <h2>The Discovery of CSS River</h2>
  <p>Published on Oct 14, 2026</p>
  <p>A roaring current of colors has been discovered...</p>
</article>

<!-- A themed division -->
<section>
  <h2>Kingdom Statistics</h2>
  <p>Population: 4,000 Adventurers</p>
</section>`,
      tip: "Rule of thumb: Could this content be syndicated in an RSS feed or shared standalone? If yes, it's an <article>!",
    },

    // Scene 6: Interactive Semantics Check
    {
      type: "choice",
      subtitle: "Temple Trial",
      title: "The Unique Main Landmark",
      question: "How many <main> elements should exist on a single HTML document?",
      options: [
        "As many as there are sections.",
        "One for each column on the screen.",
        "Exactly ONE per webpage.",
        "None, <main> is optional and deprecated.",
      ],
      answer: 2,
      explanation: "A webpage must have only one <main> element, containing the central unique content of that document.",
    },

    // Scene 7: Final Boss Challenge - Restore the Temple of Structure
    {
      type: "challenge",
      subtitle: "Final Boss Quest",
      title: "Restore the Temple of Structure",
      instructions: `The Temple of Structure lies in ruins! Replace all generic tags with proper HTML5 semantic landmarks to awaken the temple's magic.

Rebuild the temple homepage with:
1. A <header> containing an <h1>: "Temple of Structure".
2. A <nav> containing at least two links (<a>): "Enter" and "Lore".
3. A <main> container containing:
   - A <section> with an <h2>: "Sacred Chamber" and a paragraph (<p>).
   - An <article> with an <h2>: "Chronicles of Elder Oak" and a paragraph (<p>).
   - An <aside> with an <h3>: "Ancient Wisdom" and a small note.
4. A <footer> containing a copyright paragraph: "© 2026 WebQuest HTML Forest".`,
      starterCode: `<!DOCTYPE html>
<html>
<head>
  <title>Temple of Structure</title>
</head>
<body>

  <!-- 1. Semantic header with h1 -->

  <!-- 2. Semantic nav with 2 links -->

  <!-- 3. Semantic main containing section, article, and aside -->

  <!-- 4. Semantic footer with copyright -->

</body>
</html>`,
      solution: `<!DOCTYPE html>
<html>
<head>
  <title>Temple of Structure</title>
</head>
<body>

  <header>
    <h1>Temple of Structure</h1>
  </header>

  <nav>
    <a href="#enter">Enter</a> | 
    <a href="#lore">Lore</a>
  </nav>

  <main>
    <section id="enter">
      <h2>Sacred Chamber</h2>
      <p>The foundations of the web are carved into stone.</p>
    </section>

    <article id="lore">
      <h2>Chronicles of Elder Oak</h2>
      <p>Before colors flowed, structure governed the realm.</p>
    </article>

    <aside>
      <h3>Ancient Wisdom</h3>
      <p>Clean semantic code outlasts all fleeting trends.</p>
    </aside>
  </main>

  <footer>
    <p>© 2026 WebQuest HTML Forest</p>
  </footer>

</body>
</html>`,
      hints: [
        "Use <header>, <nav>, <main>, <section>, <article>, <aside>, and <footer>.",
        "Place the <section>, <article>, and <aside> inside the <main> block.",
        "Put your navigation links inside <nav>...</nav>.",
        "Put the copyright line inside <footer>...</footer>.",
      ],
      xp: 200,
      reward: "Forest Crown & Master Scribe Seal",
    },

    // Scene 8: Final Boss Triumph & Realm Completion
    {
      type: "reward",
      title: "The HTML Forest is Restored!",
      subtitle: "HTML Forest Kingdom Completed",
      mentor: "Elder Oak",
      dialogue: `BEHOLD! The Temple of Structure radiates with blinding emerald brilliance!

You have journeyed from discovering the first tag in the Ancient Scroll, through the voices of text and lists, across linked journals and data tables, past the Messenger's Portal, and now stand as a true Architect of Semantic Structure.

You are no longer a mere novice. You are an HTML Master.

The canopy parts. Down below, the rushing sounds of water beckon...

The CSS River has unsealed its gates. The next chapter of your WebQuest awaits!`,
      rewards: [
        "👑 Forest Crown of Structure",
        "📜 Master Scribe Seal",
        "⭐ +200 XP",
        "🌊 CSS River Kingdom Unlocked!",
      ],
      nextLesson: "css-lesson-1",
    },
  ],
};

export default htmlLesson5;
