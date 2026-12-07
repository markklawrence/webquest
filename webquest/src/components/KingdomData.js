import htmlForest from "../assets/images/html-forest.png";
import cssRiver from "../assets/images/css-river.png";
import jsMountains from "../assets/images/js-mountains.png";
import reactCastle from "../assets/images/react-castle.png";
import macroVolcano from "../assets/images/macro-volcano.png";

import htmlLogo from "../assets/icons/html.png";
import cssLogo from "../assets/icons/css.png";
import jsLogo from "../assets/icons/javascript.png";
import reactLogo from "../assets/icons/react.png";
import volcanoLogo from "../assets/icons/volcano.png";

const KingdomData = [
  {
    id: "html",

    name: "HTML Forest",

    logo: htmlLogo,

    image: htmlForest,

    color: "#22c55e",

    tagline: "The Foundation of Every Webpage",

    difficulty: 1,

    description:
      "Discover the enchanted forest where every webpage begins. Learn the structure of websites before bringing them to life.",

    lessons: [
      {
        id: 1,
        title: "HTML Foundations",
        quest: "The Ancient Scroll",
        objective: "Create your first valid HTML document.",
        skills: ["DOCTYPE", "html", "head", "body"],
        xp: 100,
        difficulty: 1,
        completed: false,
        locked: false,
      },
      {
        id: 2,
        title: "Text & Lists",
        quest: "Voices of the Forest",
        objective:
          "Learn how webpages display text and organize information using lists.",
        skills: ["Headings", "Paragraphs", "Lists", "Formatting"],
        xp: 120,
        difficulty: 1,
        completed: false,
        locked: false,
      },
      {
        id: 3,
        title: "Links, Images & Tables",
        quest: "Explorer's Journal",
        objective:
          "Connect pages, display images and organize data using tables.",
        skills: ["Links", "Images", "Tables"],
        xp: 140,
        difficulty: 2,
        completed: false,
        locked: false,
      },
      {
        id: 4,
        title: "Forms",
        quest: "Messenger's Portal",
        objective:
          "Collect information from visitors using HTML forms.",
        skills: ["Forms", "Input", "Labels", "Buttons"],
        xp: 170,
        difficulty: 2,
        completed: false,
        locked: false,
      },
      {
        id: 5,
        title: "Semantic HTML",
        quest: "Temple of Structure",
        objective:
          "Build webpages using semantic HTML for accessibility and organization.",
        skills: ["header", "section", "article", "footer"],
        xp: 200,
        difficulty: 3,
        completed: false,
        locked: false,
      },
    ],

    map: {
      top: 7,
      left: -5,
      width: 50,
      height: 60,
    },
  },

  {
    id: "css",

    name: "CSS River",

    logo: cssLogo,

    image: cssRiver,

    color: "#38bdf8",

    tagline: "Where Beauty Flows Through Every Code",

    difficulty: 2,

    description:
      "Follow the magical river where plain webpages transform into stunning designs with colors, layouts and animations.",

    lessons: [
      {
        id: 1,
        title: "CSS Basics",
        quest: "Whispering Currents",
        objective: "Discover how CSS styles HTML elements with selectors and properties.",
        skills: ["CSS Syntax", "Selectors", "External Stylesheet", "Colors"],
        xp: 100,
        difficulty: 2,
        completed: false,
        locked: false,
      },
      {
        id: 2,
        title: "Colors & Typography",
        quest: "Palette of the Rapids",
        objective: "Master typography, font hierarchy, text styling and flowing gradients.",
        skills: ["font-family", "font-size", "text-align", "Gradients"],
        xp: 120,
        difficulty: 2,
        completed: false,
        locked: false,
      },
      {
        id: 3,
        title: "Box Model",
        quest: "Stone Foundations",
        objective: "Master the fundamental building blocks of spacing and sizing in web design.",
        skills: ["Content", "Padding", "Border", "Margin"],
        xp: 140,
        difficulty: 2,
        completed: false,
        locked: false,
      },
      {
        id: 4,
        title: "Flexbox",
        quest: "The Great Confluence",
        objective: "Command modern one-dimensional flexible layouts with ease.",
        skills: ["display: flex", "justify-content", "align-items", "gap"],
        xp: 170,
        difficulty: 3,
        completed: false,
        locked: false,
      },
      {
        id: 5,
        title: "Grid & Responsive",
        quest: "Cascading Falls",
        objective: "Craft two-dimensional responsive layouts that adapt to any screen size.",
        skills: ["display: grid", "grid-template-columns", "Media Queries", "Responsive"],
        xp: 200,
        difficulty: 3,
        completed: false,
        locked: false,
      },
    ],

    map: {
      top: 50,
      left: -2,
      width: 50,
      height: 50,
    },
  },

  {
    id: "javascript",

    name: "JavaScript Mountains",

    logo: jsLogo,

    image: jsMountains,

    color: "#facc15",

    tagline: "Where Logic Awakens Among The Mountains.",

    difficulty: 3,

    description:
      "Climb the snowy mountains where static pages awaken with logic, interaction and dynamic behaviour.",

    lessons: [
      {
        id: 1,
        title: "Variables",
        quest: "Spark of Logic",
        objective: "Awaken logic by declaring, assigning and mutating values in memory.",
        skills: ["let", "const", "Strings", "Numbers", "Booleans"],
        xp: 100,
        difficulty: 3,
        completed: false,
        locked: false,
      },
      {
        id: 2,
        title: "Conditions & Loops",
        quest: "Path of Decisions",
        objective: "Command logic branches with if/else and repeat powerful spell cycles.",
        skills: ["if/else", "Logical Operators", "for loops", "while"],
        xp: 130,
        difficulty: 3,
        completed: false,
        locked: false,
      },
      {
        id: 3,
        title: "Functions",
        quest: "Spells of Repeatability",
        objective: "Forge reusable incantations of code using parameters and return values.",
        skills: ["function", "Parameters", "Return Values", "Arrow Functions"],
        xp: 160,
        difficulty: 3,
        completed: false,
        locked: false,
      },
      {
        id: 4,
        title: "DOM Manipulation",
        quest: "Awakening Elements",
        objective: "Breathe life into the static webpage by selecting and mutating HTML elements.",
        skills: ["querySelector", "textContent", "classList", "style"],
        xp: 190,
        difficulty: 4,
        completed: false,
        locked: false,
      },
      {
        id: 5,
        title: "Events",
        quest: "Mountain Echoes",
        objective: "Listen to clicks, keystrokes, and user inputs to trigger dynamic reactions.",
        skills: ["addEventListener", "click", "keydown", "input"],
        xp: 220,
        difficulty: 4,
        completed: false,
        locked: false,
      },
    ],

    map: {
      top: 4,
      left: 27,
      width: 60,
      height: 55,
    },
  },

  {
    id: "react",

    name: "React Castle",

    logo: reactLogo,

    image: reactCastle,

    color: "#60a5fa",

    tagline: "The Kingdom of Components",

    difficulty: 4,

    description:
      "Enter the royal castle where reusable components, state and routing combine to build modern web applications.",

    lessons: [
      {
        id: 1,
        title: "Components",
        quest: "The Grand Hall",
        objective: "Forge modular UI building blocks with JSX.",
        skills: ["JSX", "Functional Components", "Reusability", "Composition"],
        xp: 120,
        difficulty: 4,
        completed: false,
        locked: false,
      },
      {
        id: 2,
        title: "Props",
        quest: "Royal Messages",
        objective: "Pass royal data streams down from parent to child components.",
        skills: ["props", "Destructuring", "Parent-to-Child", "Children"],
        xp: 150,
        difficulty: 4,
        completed: false,
        locked: false,
      },
      {
        id: 3,
        title: "State",
        quest: "Living Tapestries",
        objective: "Command reactive component memory that updates UI automatically.",
        skills: ["useState", "Re-renders", "State Updates", "UI Sync"],
        xp: 180,
        difficulty: 4,
        completed: false,
        locked: false,
      },
      {
        id: 4,
        title: "Hooks",
        quest: "Tower of Memory",
        objective: "Master side effects, timers, and data synchronization with useEffect.",
        skills: ["useEffect", "Dependency Array", "Lifecycle", "Cleanup"],
        xp: 210,
        difficulty: 4,
        completed: false,
        locked: false,
      },
      {
        id: 5,
        title: "Routing",
        quest: "Castle Corridors",
        objective: "Construct multi-room seamless single-page navigation with React Router.",
        skills: ["React Router", "Routes", "Link", "useParams"],
        xp: 250,
        difficulty: 5,
        completed: false,
        locked: false,
      },
    ],

    map: {
      top: 33,
      left: 24,
      width: 55,
      height: 45,
    },
  },

  {
    id: "volcano",

    name: "Macro Challenge Volcano",

    logo: volcanoLogo,

    image: macroVolcano,

    color: "#f97316",

    tagline: "The Final Trial Awaits",

    difficulty: 5,

    description:
      "The final kingdom where everything you've learned comes together in one epic WebQuest challenge.",

    lessons: [
      {
        id: 1,
        title: "Mini Project",
        quest: "Trial of Embers",
        objective: "Forge an all-in-one interactive project in the volcanic forge.",
        skills: ["HTML+CSS+JS", "Project Architecture", "Interactive Widgets"],
        xp: 200,
        difficulty: 5,
        completed: false,
        locked: false,
      },
      {
        id: 2,
        title: "Portfolio",
        quest: "Scroll of Mastery",
        objective: "Craft a developer portfolio ready to showcase to the world.",
        skills: ["Showcase Design", "Responsive Layouts", "Cards & Grids"],
        xp: 250,
        difficulty: 5,
        completed: false,
        locked: false,
      },
      {
        id: 3,
        title: "Debugging",
        quest: "Extinguishing Bugs",
        objective: "Track down elusive bugs and extinguish volcanic exceptions.",
        skills: ["DevTools Console", "Error Stack Traces", "Bug Fixing"],
        xp: 250,
        difficulty: 5,
        completed: false,
        locked: false,
      },
      {
        id: 4,
        title: "Deployment",
        quest: "Summit of the World",
        objective: "Package your creation and launch it live onto the web.",
        skills: ["Build Pipeline", "Vite Production", "Hosting & Netlify/Vercel"],
        xp: 300,
        difficulty: 5,
        completed: false,
        locked: false,
      },
      {
        id: 5,
        title: "Final Boss Quest",
        quest: "Volcano Overlord",
        objective: "Defeat the Volcano Overlord in the ultimate master challenge!",
        skills: ["Full WebQuest Mastery", "State + Logic + Styling", "Boss Triumph"],
        xp: 500,
        difficulty: 5,
        completed: false,
        locked: false,
      },
    ],

    map: {
      top: 6,
      left: 58,
      width: 45,
      height: 78,
    },
  },
];

export default KingdomData;