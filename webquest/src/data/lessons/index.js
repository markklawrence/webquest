import htmlLesson1 from "./html/lesson1";
import htmlLesson2 from "./html/lesson2";
import htmlLesson3 from "./html/lesson3";
import htmlLesson4 from "./html/lesson4";
import htmlLesson5 from "./html/lesson5";

import cssLesson1 from "./css/lesson1";
import cssLesson2 from "./css/lesson2";
import cssLesson3 from "./css/lesson3";
import cssLesson4 from "./css/lesson4";
import cssLesson5 from "./css/lesson5";

import jsLesson1 from "./js/lesson1";
import jsLesson2 from "./js/lesson2";
import jsLesson3 from "./js/lesson3";
import jsLesson4 from "./js/lesson4";
import jsLesson5 from "./js/lesson5";

import reactLesson1 from "./react/lesson1";
import reactLesson2 from "./react/lesson2";
import reactLesson3 from "./react/lesson3";
import reactLesson4 from "./react/lesson4";
import reactLesson5 from "./react/lesson5";

import volcanoLesson1 from "./volcano/lesson1";
import volcanoLesson2 from "./volcano/lesson2";
import volcanoLesson3 from "./volcano/lesson3";
import volcanoLesson4 from "./volcano/lesson4";
import volcanoLesson5 from "./volcano/lesson5";

// Central registry of authored lessons
export const lessonRegistry = {
  html: {
    1: htmlLesson1,
    "html-lesson-1": htmlLesson1,

    2: htmlLesson2,
    "html-lesson-2": htmlLesson2,

    3: htmlLesson3,
    "html-lesson-3": htmlLesson3,

    4: htmlLesson4,
    "html-lesson-4": htmlLesson4,

    5: htmlLesson5,
    "html-lesson-5": htmlLesson5,
  },
  css: {
    1: cssLesson1,
    "css-lesson-1": cssLesson1,

    2: cssLesson2,
    "css-lesson-2": cssLesson2,

    3: cssLesson3,
    "css-lesson-3": cssLesson3,

    4: cssLesson4,
    "css-lesson-4": cssLesson4,

    5: cssLesson5,
    "css-lesson-5": cssLesson5,
  },
  javascript: {
    1: jsLesson1,
    "js-lesson-1": jsLesson1,

    2: jsLesson2,
    "js-lesson-2": jsLesson2,

    3: jsLesson3,
    "js-lesson-3": jsLesson3,

    4: jsLesson4,
    "js-lesson-4": jsLesson4,

    5: jsLesson5,
    "js-lesson-5": jsLesson5,
  },
  react: {
    1: reactLesson1,
    "react-lesson-1": reactLesson1,

    2: reactLesson2,
    "react-lesson-2": reactLesson2,

    3: reactLesson3,
    "react-lesson-3": reactLesson3,

    4: reactLesson4,
    "react-lesson-4": reactLesson4,

    5: reactLesson5,
    "react-lesson-5": reactLesson5,
  },
  volcano: {
    1: volcanoLesson1,
    "volcano-lesson-1": volcanoLesson1,

    2: volcanoLesson2,
    "volcano-lesson-2": volcanoLesson2,

    3: volcanoLesson3,
    "volcano-lesson-3": volcanoLesson3,

    4: volcanoLesson4,
    "volcano-lesson-4": volcanoLesson4,

    5: volcanoLesson5,
    "volcano-lesson-5": volcanoLesson5,
  },
};

/**
 * Retrieves a lesson by kingdom ID and lesson ID.
 * Supports string/number conversions and stable IDs (e.g. 'html', 1 or 'css', 1 or 'javascript', 1).
 */
export function getLesson(kingdomId, lessonId) {
  if (!kingdomId || !lessonId) return null;

  const kingdomKey = String(kingdomId).toLowerCase().trim();
  const lessonKey = String(lessonId).toLowerCase().trim();
  const numericKey = Number(lessonId);

  const kingdomLessons = lessonRegistry[kingdomKey];
  if (!kingdomLessons) return null;

  if (kingdomLessons[lessonKey]) {
    return kingdomLessons[lessonKey];
  }

  if (!Number.isNaN(numericKey) && kingdomLessons[numericKey]) {
    return kingdomLessons[numericKey];
  }

  return null;
}

export default {
  lessonRegistry,
  getLesson,
};
