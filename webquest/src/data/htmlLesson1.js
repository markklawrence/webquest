// =======================================================
// 🌳 HTML Forest
// Lesson 1 — The Ancient Scroll (HTML Foundations)
// =======================================================

const htmlLesson1 = {
  id: "html-lesson-1",

  title: "The Ancient Scroll",

  subtitle: "HTML Foundations",

  kingdom: "HTML Forest",

  mentor: "Elder Oak",

  difficulty: 1,

  xpReward: 100,

  nextLesson: "html-lesson-2",

  content: [

    // ===================================================
    // Scene 1
    // ===================================================

    {
      type: "story",

      chapter: "Chapter I",

      title: "The Ancient Scroll",

      mentor: "Elder Oak",

      image: null,

      dialogue: `Welcome, young explorer.

For centuries, the HTML Forest has guarded an ancient language—a language capable of bringing ideas to life on the web.

Every website you have ever visited...

Google.
YouTube.
Amazon.
Netflix.

...all began with this very language.

Today, your journey begins.

Before you can build magnificent websites, you must first understand the magic that gives them structure.

Come.

The Ancient Scroll awaits.`,
    },

    // ===================================================
    // Scene 2
    // ===================================================

    {
      type: "lesson",

      subtitle: "Every Website Begins Somewhere",

      title: "What is a Webpage?",

      image: "webpages",

      text: `Think about the websites you visit every day.

Google helps you search.
YouTube lets you watch videos.
Amazon helps people shop online.
Netflix streams movies and shows.

Although they all look different, they have one thing in common...

They are all webpages.

A website is simply a collection of webpages connected together.`,

      cards: [
        {
          title: "Google",
          icon: "🔍",
          description: "Search the web",
        },

        {
          title: "YouTube",
          icon: "🎥",
          description: "Watch videos",
        },

        {
          title: "Amazon",
          icon: "🛒",
          description: "Online shopping",
        },

        {
          title: "Netflix",
          icon: "🎬",
          description: "Streaming entertainment",
        },
      ],
    },

    // ===================================================
    // Scene 3
    // ===================================================

    {
      type: "interactive",

      subtitle: "Explorer's Observation",

      title: "Find the Webpages",

      question: "Which of these are webpages?",

      options: [
        {
          text: "Google",
          correct: true,
        },

        {
          text: "Chrome Browser",
          correct: false,
        },

        {
          text: "Amazon",
          correct: true,
        },

        {
          text: "YouTube",
          correct: true,
        },
      ],

      explanation: `Chrome is a browser.

Google, Amazon and YouTube are webpages that the browser displays.`,
    },

    // 👇 Continue here with Scene 4 in the next part...
    // ===================================================
    // Scene 4
    // ===================================================

    {
      type: "dialogue",

      chapter: "Chapter I",

      title: "The Browser's Secret",

      mentor: "Elder Oak",

      image: null,

      dialogue: `You have now discovered what a webpage is.

But have you ever wondered...

How does your computer know how to display a webpage?

After all...

A browser cannot understand plain English.

Instead, it understands a very special language.

That language is called HTML.`,

    },

    // ===================================================
    // Scene 5
    // ===================================================

    {
      type: "lesson",

      subtitle: "Browser Magic",

      title: "How Browsers Understand Webpages",

      image: "browser-flow",

      text: `Whenever you open a website, your browser receives an HTML document.

It carefully reads every line of HTML.

Then it transforms that code into the webpage you see on your screen.

Without HTML, browsers would have no instructions to follow.`,

      cards: [

        {
          title: "Step 1",
          icon: "📄",
          description: "Read the HTML document"
        },

        {
          title: "Step 2",
          icon: "🧠",
          description: "Understand every HTML element"
        },

        {
          title: "Step 3",
          icon: "🖥️",
          description: "Build the webpage on your screen"
        }

      ]

    },

    // ===================================================
    // Scene 6
    // ===================================================

    {
      type: "dialogue",

      chapter: "Chapter I",

      title: "The Ancient Language",

      mentor: "Elder Oak",

      image: null,

      dialogue: `HTML stands for HyperText Markup Language.

Don't worry if that sounds complicated.

Let's break it down.

HyperText means webpages can connect to one another.

Markup means we add labels that describe our content.

Language means browsers know exactly how to understand those labels.

Together, HTML becomes the universal language used to build webpages.`,

    },

    // ===================================================
    // Scene 7
    // ===================================================

    {
      type: "lesson",

      subtitle: "HTML Creates Structure",

      title: "The Skeleton of Every Website",

      image: "house-analogy",

      text: `Imagine building a house.

Before painting the walls or decorating the rooms, you first build the structure.

Websites work exactly the same way.

HTML creates the structure of every webpage.

Later, CSS makes it beautiful.

JavaScript makes it interactive.

Without HTML, there is nothing for the browser to display.`,

      cards: [

        {
          title: "🦴 HTML",
          description: "Creates the structure"
        },

        {
          title: "🎨 CSS",
          description: "Adds colors and styling"
        },

        {
          title: "⚡ JavaScript",
          description: "Adds behaviour and interaction"
        }

      ]

    },

    // ===================================================
    // Scene 8
    // ===================================================

    {
      type: "lesson",

      subtitle: "Everything is an HTML Element",

      title: "The Building Blocks of a Webpage",

      image: "html-elements",

      text: `Imagine building a castle.

You don't create the entire castle in one step.

You place one brick at a time.

Webpages are built in exactly the same way.

Instead of bricks, HTML uses elements.

Every heading...
Every paragraph...
Every button...
Every image...
Every link...

...is an HTML element.

When combined together, these elements create an entire webpage.`,

      cards: [

        {
          title: "📰 Heading",
          description: "Displays an important title."
        },

        {
          title: "📄 Paragraph",
          description: "Displays normal text."
        },

        {
          title: "🖼 Image",
          description: "Displays a picture."
        },

        {
          title: "🔗 Link",
          description: "Connects one webpage to another."
        },

        {
          title: "🔘 Button",
          description: "Lets users perform actions."
        },

        {
          title: "📋 List",
          description: "Displays multiple related items."
        }

      ],

      tip:
        "A webpage is simply lots of HTML elements working together."

    },

    // ===================================================
    // Scene 9
    // ===================================================

    {
      type: "lesson",

      subtitle: "How HTML Creates Elements",

      title: "Meet HTML Tags",

      image: "html-tags",

      text: `Browsers cannot understand plain text alone.

Instead, HTML surrounds content with special labels called tags.

These tags tell the browser what the content actually represents.

Let's look at a few examples.

A heading uses one tag.

A paragraph uses another.

Even buttons and links have their own tags.

Tags are simply instructions for the browser.`,

      code: `<h1>Welcome Explorer</h1>

<p>Your journey begins here.</p>

<button>Start Quest</button>

<a>Visit the Kingdom</a>`,

      tip:
        "Different tags create different kinds of webpage content."

    },

    // ===================================================
    // Scene 10
    // ===================================================

    {
      type: "lesson",

      subtitle: "Every Element Has Three Parts",

      title: "Opening Tag • Content • Closing Tag",

      image: "tag-anatomy",

      text: `Let's examine one complete HTML element.

<h1>Hello Explorer</h1>

Although it looks like one line, it actually contains three different parts.

① Opening Tag
This tells the browser where the element begins.

② Content
This is the text the visitor will actually see.

③ Closing Tag
This tells the browser where the element ends.

When all three parts work together, they form a complete HTML element.`,

      cards: [

        {
          title: "<h1>",
          icon: "🟢",
          description: "Opening Tag"
        },

        {
          title: "Hello Explorer",
          icon: "📖",
          description: "Content"
        },

        {
          title: "</h1>",
          icon: "🔴",
          description: "Closing Tag"
        }

      ],

      code: `<h1>Hello Explorer</h1>`,

      tip:
        "Most HTML elements have both an opening tag and a closing tag."

    },

    // ===================================================
    // Interactive Activity: Tag Builder Lab
    // ===================================================
    {
      type: "activity",
      activityType: "tagBuilderLab",
      title: "Ancient Scroll Tag Assembler",
      subtitle: "Hands-on Activity",
      instructions: "Assemble real HTML tags! Switch between <h1>, <p>, and <button>, customize your content string, and watch the live browser render the element in real-time!",
      mentor: "Elder Oak",
      kingdomId: "html",
    },

    // ===================================================
    // Scene 11
    // ===================================================

    {
      type: "lesson",

      subtitle: "Not Every Element Needs Two Tags",

      title: "Empty Elements",

      image: "empty-element",

      text: `Some HTML elements don't contain any content.

These are called empty elements.

Instead of wrapping text, they perform a specific task by themselves.

One common example is the line break element.`,

      code: `<br>`,

      tip: `Empty elements do not have a closing tag.`

    },
    // ===================================================
    // Scene 12
    // ===================================================

    {
      type: "lesson",

      subtitle: "The Blueprint of Every Webpage",

      title: "An HTML Document",

      image: "html-document",

      text: `Every webpage follows a standard structure.

Just like every house starts with a blueprint, every webpage starts with an HTML document.

No matter how simple or how complex a website becomes, it all begins with this foundation.`,

      code: `<!DOCTYPE html>
<html>

<head>
  <title>My First Webpage</title>
</head>

<body>

</body>

</html>`,

      tip: `Don't worry about memorising it yet. You'll understand each part one by one.`

    },

    // ===================================================
    // Scene 13
    // ===================================================

    {
      type: "lesson",

      subtitle: "Meet the Five Guardians",

      title: "Understanding the HTML Document",

      image: "document-parts",

      cards: [

        {
          title: "<!DOCTYPE html>",
          icon: "📜",
          description: "Tells the browser this document uses HTML5."
        },

        {
          title: "<html>",
          icon: "🌍",
          description: "The root element that contains the entire webpage."
        },

        {
          title: "<head>",
          icon: "🧠",
          description: "Stores information about the webpage that visitors usually don't see."
        },

        {
          title: "<title>",
          icon: "🏷️",
          description: "Sets the text shown on the browser tab."
        },

        {
          title: "<body>",
          icon: "🖥️",
          description: "Contains everything visible on the webpage."
        }

      ]

    },

    // ===================================================
    // Scene 14
    // ===================================================

    {
      type: "dialogue",

      chapter: "Chapter I",

      title: "The Browser's Final Trick",

      mentor: "Elder Oak",

      image: null,

      dialogue: `Have you noticed something interesting?

When you visit a website...

you never see the HTML tags.

Browsers read every HTML element behind the scenes,

then transform that code into the beautiful webpages you interact with every day.

That is the true magic of HTML.`

    },

    // ===================================================
    // Scene 15
    // ===================================================

    {
      type: "lesson",

      subtitle: "Browser Rendering",

      title: "From Code to Webpage",

      image: "browser-render",

      text: `Browsers do not display HTML tags.

Instead, they read those tags, understand what each element means, and then build the webpage for you.

This is why visitors only see the final webpage—not the HTML code behind it.`,

      code: `<h1>Hello Explorer</h1>

↓

Browser Reads HTML

↓

HELLO EXPLORER`

    },

    // ===================================================
    // Scene 16
    // ===================================================

    {
      type: "lesson",

      subtitle: "The First Line of Every HTML Page",

      title: "What is <!DOCTYPE html>?",

      image: "doctype",

      text: `Every HTML document should begin with a special declaration called <!DOCTYPE html>.

It is always written as the very first line of the document.

This declaration tells the browser:

"Hey! This page is written using HTML5."

Without it, different browsers might interpret your webpage differently, leading to unexpected layouts or missing features.

Think of it as introducing your webpage before the real content begins.`,

      code: `<!DOCTYPE html>

<html>

...

</html>`,

      tip: `Always place <!DOCTYPE html> at the very top of every HTML document.`

    },

    // ===================================================
    // Scene 17
    // ===================================================

    {
      type: "lesson",

      subtitle: "Elements Can Live Inside Other Elements",

      title: "Nested HTML Elements",

      image: "nested-elements",

      text: `HTML elements are often placed inside other HTML elements.

This is called nesting.

Imagine a large treasure chest.

Inside it is a smaller box.

Inside that box is a precious gem.

HTML works exactly the same way.

The <html> element contains the <body> element.

The <body> element contains headings, paragraphs, images, buttons and many other elements.

Everything fits together like boxes inside boxes.`,

      code: `<!DOCTYPE html>
<html>

  <body>

    <h1>Welcome Explorer</h1>

    <p>Your journey begins here.</p>

  </body>

</html>`,

      tip: `Indentation isn't required, but it makes HTML much easier to read.`

    },
    // ===================================================
    // Scene 18
    // ===================================================

    {
      type: "interactive",

      subtitle: "Forest Trial",

      title: "Can You Identify the HTML Structure?",

      question: "Which element contains everything visible on the webpage?",

      options: [
        "<head>",
        "<title>",
        "<body>",
        "<!DOCTYPE html>"
      ],

      answer: 2,

      success:
        "Excellent! The <body> element contains everything visitors actually see on the webpage.",

      failure:
        "Not quite. Remember: the <body> element holds all visible webpage content.",

      explanation: `Quick reminder:

<html> → entire webpage

<head> → hidden information

<title> → browser tab title

<body> → everything visible`

    },
    // ===================================================
    // Scene 19
    // ===================================================

    {
      type: "choice",

      subtitle: "Knowledge Check",

      title: "Forest Quiz",

      question: "Which statement is TRUE about HTML?",

      options: [

        "HTML is used to add colors.",

        "HTML gives structure to webpages.",

        "HTML makes websites interactive.",

        "HTML is a programming language."

      ],

      answer: 1,

      explanation: `HTML provides the structure of every webpage.

CSS is responsible for appearance.

JavaScript is responsible for interactivity.`

    },
    // ===================================================
    // Scene 20
    // ===================================================

    {
      type: "lesson",

      subtitle: "Final Mission",

      title: "Restore the Ancient Scroll",

      image: "challenge",

      text: `Elder Oak hands you a damaged Ancient Scroll.

Some of the HTML has disappeared.

Your mission is to rebuild the missing structure.

Use everything you've learned about HTML documents, elements and tags.

Only then will the Forest recognize you as an apprentice.`

    },
    // ===================================================
    // ===================================================
    // Scene 21
    // ===================================================
	
    {
      type: "challenge",

      title: "Restore the Ancient Scroll",

      subtitle: "Final Coding Challenge",

      instructions: `The Ancient Scroll has been damaged.

Several important HTML tags have disappeared.

Use everything you've learned to repair the document.

Your goal is to recreate a valid HTML page.`,

      starterCode: `<!DOCTYPE html>

______

    ______

        ______WebQuest______

    ______

    ______

        ______Welcome Explorer______

        ______Your adventure begins here.______

    ______

______`,

      solution: `<!DOCTYPE html>

<html>

    <head>

        <title>WebQuest</title>

    </head>

    <body>

        <h1>Welcome Explorer</h1>

        <p>Your adventure begins here.</p>

    </body>

</html>`,

      hints: [

        "The entire webpage lives inside one root element.",

        "The browser tab text belongs inside <title>.",

        "Visible content belongs inside <body>.",

        "Use <h1> for the heading.",

        "Use <p> for the paragraph."

      ],

      xp: 100,

      reward: "HTML Apprentice Badge"

    },
    // ===================================================
    // Scene 22
    // ===================================================

    {
      type: "reward",

      title: "Quest Complete!",

      subtitle: "HTML Foundations Complete",

      mentor: "Elder Oak",

      dialogue: `Magnificent work, Explorer.

The Ancient Scroll has been restored.

You now understand the foundations of HTML—the language that powers every webpage on the internet.

But this is only the beginning...

Ahead lies the Voices of the Forest, where you'll learn to write real webpage content using headings, paragraphs and lists.

The journey continues...`,

      rewards: [

        "🏅 HTML Apprentice Badge",

        "⭐ +100 XP",

        "🌳 Lesson 2 Unlocked",

        "📜 Ancient Scroll Restored"

      ],

      nextLesson: "html-lesson-2"
    }
  ]
};
export default htmlLesson1;
