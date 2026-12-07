import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

import GameHUD from "./GameHUD";
import StorySlide from "./StorySlide";
import DialogueSlide from "./DialogueSlide";
import RevealSlide from "./RevealSlide";
import ExplanationSlide from "./ExplanationSlide";
import ChoiceSlide from "./ChoiceSlide";
import QuizSlide from "./QuizSlide";
import InteractiveSlide from "./InteractiveSlide";
import ChallengeSlide from "./ChallengeSlide";
import RewardSlide from "./RewardSlide";
import ActivitySlide from "./ActivitySlide";

function LessonContent({ lesson, lessonId = 1, kingdomId = "html", onComplete }) {
  const [page, setPage] = useState(0);
  const [earnedXP, setEarnedXP] = useState(0);

  if (!lesson || !Array.isArray(lesson.content) || lesson.content.length === 0) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-center">
        <div className="max-w-md p-8 rounded-3xl bg-[#111111] border border-white/10">
          <p className="text-emerald-400 uppercase tracking-widest text-xs font-bold">WebQuest Chamber</p>
          <h2 className="mt-3 text-3xl font-cinzel text-white">Lesson In Preparation</h2>
          <p className="mt-4 text-gray-400 text-sm leading-relaxed">
            Elder Oak is currently preparing this scroll's trials. Please return to the Kingdom map.
          </p>
        </div>
      </div>
    );
  }

  const totalSlides = lesson.content.length;
  const current = lesson.content[page] || {};
  const mentor = current.mentor || lesson.mentor || "Elder Oak";

  const next = () => {
    // Award XP for quiz/choice correct answers handled inside those components
    if (page < totalSlides - 1) {
      setPage((p) => p + 1);
    } else if (onComplete) {
      onComplete();
    }
  };

  const back = () => {
    if (page > 0) setPage((p) => p - 1);
  };

  // Common props for all slides
  const navProps = {
    currentSlide: page,
    totalSlides,
    onBack: back,
    onNext: next,
    mentor,
    kingdomId,
  };

  const renderSlide = () => {
    switch (current.type) {
      case "story":
        return (
          <StorySlide
            chapter={current.chapter || "Chapter I"}
            title={current.title}
            image={current.image}
            dialogue={current.dialogue}
            {...navProps}
          />
        );

      case "dialogue":
        return (
          <DialogueSlide
            chapter={current.chapter || "Chapter I"}
            title={current.title}
            image={current.image}
            dialogue={current.dialogue}
            {...navProps}
          />
        );

      case "reveal":
        return (
          <RevealSlide
            subtitle={current.subtitle || "Discovery"}
            title={current.title}
            description={current.description}
            hiddenTitle={current.hiddenTitle}
            hiddenContent={current.hiddenContent}
            {...navProps}
          />
        );

      case "lesson":
      case "explanation":
      case "example":
      case "diagram":
      case "tip":
        return (
          <ExplanationSlide
            subtitle={current.subtitle || "Lesson Concept"}
            title={current.title}
            image={current.image}
            text={current.text}
            cards={current.cards}
            code={current.code}
            tip={current.tip}
            {...navProps}
          />
        );

      case "interactive":
        return (
          <InteractiveSlide
            subtitle={current.subtitle}
            title={current.title}
            question={current.question}
            options={current.options}
            answer={current.answer}
            success={current.success}
            failure={current.failure}
            explanation={current.explanation}
            {...navProps}
          />
        );

      case "choice":
        return (
          <ChoiceSlide
            subtitle={current.subtitle || "Knowledge Test"}
            title={current.title}
            question={current.question}
            options={current.options}
            answer={current.answer}
            explanation={current.explanation}
            {...navProps}
          />
        );

      case "quiz":
        return (
          <QuizSlide
            subtitle={current.subtitle}
            title={current.title}
            question={current.question}
            options={current.options}
            answer={current.answer}
            explanation={current.explanation}
            {...navProps}
          />
        );

      case "activity":
      case "lab":
      case "playground":
        return (
          <ActivitySlide
            activityType={current.activityType || "colorLab"}
            title={current.title}
            subtitle={current.subtitle || "Interactive Activity"}
            instructions={current.instructions || current.text}
            targetGoal={current.targetGoal}
            {...navProps}
          />
        );

      case "challenge":
        return (
          <ChallengeSlide
            title={current.title}
            subtitle={current.subtitle || "Coding Challenge"}
            instructions={current.instructions || current.text}
            starterCode={current.starterCode || current.code}
            solution={current.solution}
            hints={current.hints}
            xp={current.xp || 100}
            {...navProps}
          />
        );

      case "reward":
        return (
          <RewardSlide
            title={current.title || "Quest Complete!"}
            subtitle={current.subtitle}
            mentor={mentor}
            dialogue={current.dialogue}
            rewards={current.rewards}
            kingdomId={kingdomId}
            lessonId={lessonId}
            xpReward={lesson.xpReward || 100}
          />
        );

      default:
        return (
          <ExplanationSlide
            subtitle="Explorer's Path"
            title={current.title || "Lesson Section"}
            image={current.image}
            text={current.text || current.dialogue}
            cards={current.cards}
            code={current.code}
            tip={current.tip}
            {...navProps}
          />
        );
    }
  };

  return (
    <div className={`h-screen flex flex-col ${kingdomId === "css" ? "bg-[#050f1a]" : kingdomId === "react" ? "bg-[#060e1c]" : kingdomId === "javascript" ? "bg-[#120f06]" : kingdomId === "volcano" ? "bg-[#130501]" : "bg-[#08110a]"} text-white overflow-hidden`}>
      {/* Game HUD at top */}
      <GameHUD
        chapter={current.chapter || lesson.subtitle || "Quest"}
        lessonTitle={lesson.title}
        currentSlide={page}
        totalSlides={totalSlides}
        xp={lesson.xpReward || 100}
        kingdom={kingdomId}
      />

      {/* Slide content — AnimatePresence at this level prevents white flash */}
      <div className="flex-1 overflow-hidden flex flex-col relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={page}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="absolute inset-0 flex flex-col"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

export default LessonContent;