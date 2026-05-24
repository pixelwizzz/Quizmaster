import { Quiz, Question } from "../types";

// Dynamic procedural generator for custom topics
export function generateProceduralQuiz(topic: string): Quiz {
  const cleanTopic = topic.trim();
  const normalized = cleanTopic.toLowerCase();

  // Create customized high-quality questions for common topics
  if (normalized.includes("javascript") || normalized.includes("js") || normalized.includes("web dev")) {
    return {
      id: `custom_${Date.now()}`,
      title: `${cleanTopic} Masterclass`,
      category: "Technology",
      description: `A custom-generated test based on your interest: "${cleanTopic}". Evaluate your mastery over advanced structures, promises, and syntax.`,
      durationMins: 5,
      xpValue: 120,
      icon: "terminal",
      rating: 4.8,
      color: "primary",
      questions: [
        {
          id: "cb_js1",
          question: "What is the primary reason for using closures in JavaScript?",
          options: ["To create private variables and encapsulate inner state", "To speed up loop processing", "To link HTML files dynamically", "To avoid memory allocation entirely"],
          correctAnswer: 0,
          explanation: "Closures allow parent functions to secure their scopes, creating highly effective data encapsulation and private parameters.",
          points: 15
        },
        {
          id: "cb_js2",
          question: "Which of the following is true regarding asynchronous JavaScript?",
          options: ["Promises were deprecated in ES6", "Async/Await is semantic sugar on top of Promises", "setTimeout blocks the main execution stream", "JavaScript uses multiple kernel-level computing threads"],
          correctAnswer: 1,
          explanation: "The async/await structures introduce synchronous-looking visual patterns but rely entirely on underlying ES Promises and the single-threaded Event Loop.",
          points: 15
        },
        {
          id: "cb_js3",
          question: "What does the 'typeof' operator return for a declaration of 'null'?",
          options: ["'undefined'", "'null'", "'object'", "'boolean'"],
          correctAnswer: 2,
          explanation: "In JavaScript, typeof null is evaluated as 'object'. This is a historical bug in the language that was left unpatched to secure compatibility of legacy architectures.",
          points: 15
        }
      ]
    };
  }

  if (normalized.includes("space") || normalized.includes("astronomy") || normalized.includes("universe")) {
    return {
      id: `custom_${Date.now()}`,
      title: `Cosmic Guide: ${cleanTopic}`,
      category: "Science",
      description: `Stellar quiz mapping your designated field: "${cleanTopic}". Inspect your knowledge of planets, cosmic vectors, and astrophysics.`,
      durationMins: 5,
      xpValue: 120,
      icon: "rocket",
      rating: 4.9,
      color: "secondary",
      questions: [
        {
          id: "cb_sp1",
          question: "Which celestial planet holds the title of hottest body in the Solar System?",
          options: ["Mercury", "Mars", "Venus", "Jupiter"],
          correctAnswer: 2,
          explanation: "Venus is the hottest planet due to its extremely dense atmosphere of greenhouse gases, tracking average surfaces around 460 degrees Celsius.",
          points: 15
        },
        {
          id: "cb_sp2",
          question: "What state represents the ultimate thermodynamic collapse limit of a massive star's dead core?",
          options: ["White Dwarf", "Red Giant", "Black Hole", "Nebula"],
          correctAnswer: 2,
          explanation: "When stellar masses exceed the Tolman-Oppenheimer-Volkoff limit, gravitational compression overrides quantum pressures, forming a singular Black Hole.",
          points: 15
        }
      ]
    };
  }

  // General theme-based fallback template for any typed custom category!
  // This takes the input word and creates semantic questions so it feels dynamically generated!
  return {
    id: `custom_${Date.now()}`,
    title: `${cleanTopic} Expert Quiz`,
    category: "Specialist",
    description: `A custom-synthesized interactive challenge formulated dynamically for you on the theme: "${cleanTopic}".`,
    durationMins: 5,
    xpValue: 100,
    icon: "psychology",
    rating: 4.5,
    color: "tertiary",
    questions: [
      {
        id: "cb_g1",
        question: `Which fundamental principle is most critical to understanding the core concepts of '${cleanTopic}'?`,
        options: [
          `The structural synthesis of systematic networks inside ${cleanTopic}`,
          "The mechanical friction laws of thermodynamic decay",
          "The modular encapsulation of isolated nodes",
          "The historical preservation of linear arrays"
        ],
        correctAnswer: 0,
        explanation: `Under analyzing '${cleanTopic}' structures, understanding the systematic connections of components represents the definitive prerequisite.`,
        points: 15
      },
      {
        id: "cb_g2",
        question: `When exploring advanced topics in ${cleanTopic}, what is typically recognized as the primary bottleneck?`,
        options: [
          "Incompatible hardware components",
          `High cognitive load and systemic complexities native to ${cleanTopic}`,
          "A lack of historical research data",
          "Uncontrollable atmospheric cooling coefficients"
        ],
        correctAnswer: 1,
        explanation: `Mitigating high systemic complexity is universally considered the final critical barrier in advancing mastery over ${cleanTopic}.`,
        points: 15
      },
      {
        id: "cb_g3",
        question: `What is considered the ultimate reward or goal of thoroughly mastering '${cleanTopic}'?`,
        options: [
          `Unlocking optimal efficiency and structural innovation within the scope of ${cleanTopic}`,
          "Reverting to classical mechanical manual computation",
          "Eliminating the need for further systematic research",
          "Converting all processes into pure thermal energy"
        ],
        correctAnswer: 0,
        explanation: `Mastering '${cleanTopic}' grants professionals the capabilities to design, refactor, and refine systematic operations with supreme efficiency.`,
        points: 15
      }
    ]
  };
}
