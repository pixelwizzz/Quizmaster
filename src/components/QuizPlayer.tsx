import { useState, useEffect, useRef } from "react";
import { Quiz, Question, QuizProgress } from "../types";
import { playSound } from "../utils/audio";
import { CheckCircle2, AlertCircle, ArrowRight, Play, Award, RotateCcw, Home, Clock, Zap } from "lucide-react";

interface QuizPlayerProps {
  quiz: Quiz;
  initialProgress?: QuizProgress;
  onProgressUpdate: (progress: QuizProgress) => void;
  onComplete: (score: number, total: number, xpEarned: number) => void;
  onCancel: () => void;
}

export default function QuizPlayer({
  quiz,
  initialProgress,
  onProgressUpdate,
  onComplete,
  onCancel,
}: QuizPlayerProps) {
  const [currentIndex, setCurrentIndex] = useState(initialProgress?.currentQuestionIndex ?? 0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isLocked, setIsLocked] = useState(false);
  const [answers, setAnswers] = useState<Record<number, number>>(initialProgress?.answers ?? {});
  const [timeLeft, setTimeLeft] = useState(quiz.durationMins * 60);
  const [quizFinished, setQuizFinished] = useState(false);

  // Sound play guard
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    // Standard timer for the quiz
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current!);
          handleFinishQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const currentQuestion = quiz.questions[currentIndex];

  const handleOptionSelect = (optionIdx: number) => {
    if (isLocked) return;
    playSound("click");
    setSelectedOption(optionIdx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isLocked) return;

    const isCorrect = selectedOption === currentQuestion.correctAnswer;
    if (isCorrect) {
      playSound("correct");
    } else {
      playSound("incorrect");
    }

    const updatedAnswers = { ...answers, [currentIndex]: selectedOption };
    setAnswers(updatedAnswers);
    setIsLocked(true);

    // Save playing progress immediately for persistence
    const progress: QuizProgress = {
      quizId: quiz.id,
      questionsCompleted: currentIndex + 1,
      totalQuestions: quiz.questions.length,
      answers: updatedAnswers,
      currentQuestionIndex: currentIndex + 1,
      lastPlayed: new Date().toISOString(),
    };
    onProgressUpdate(progress);
  };

  const handleNext = () => {
    if (currentIndex + 1 < quiz.questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsLocked(false);
    } else {
      handleFinishQuiz();
    }
  };

  const handleFinishQuiz = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setQuizFinished(true);

    // Calculate score
    let score = 0;
    Object.entries(answers).forEach(([idx, selected]) => {
      const qIdx = parseInt(idx, 10);
      if (selected === quiz.questions[qIdx].correctAnswer) {
        score++;
      }
    });

    // If time ran out or user exited early, include final option if not processed
    if (selectedOption !== null && !isLocked) {
      const finalOptionCorrect = selectedOption === currentQuestion.correctAnswer;
      if (finalOptionCorrect) {
        score++;
      }
    }

    const total = quiz.questions.length;
    const accuracy = score / total;
    const xpEarned = Math.round(quiz.xpValue * accuracy);

    playSound("victory");
    onComplete(score, total, xpEarned);
  };

  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  const progressPercentage = ((currentIndex + (isLocked ? 1 : 0)) / quiz.questions.length) * 100;

  // Render question view
  return (
    <div className="w-full max-w-3xl mx-auto py-2 px-1">
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={() => {
            playSound("click");
            onCancel();
          }}
          className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1 font-body-sm text-body-sm"
        >
          <span className="material-symbols-outlined text-[18px]">arrow_back</span>
          Exit Quiz
        </button>
        <div className="flex items-center gap-2 bg-surface-container-high border border-white/5 px-4 py-1.5 rounded-full">
          <Clock className="w-4 h-4 text-secondary animate-pulse" />
          <span className="font-label-bold text-label-bold text-on-surface text-xs font-mono tracking-wider">
            {formatTime(timeLeft)}
          </span>
        </div>
      </div>

      {/* Main card */}
      <div className="glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden mb-6">
        {/* Glowing visual backdrop */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-primary/10 rounded-full blur-3xl -mr-16 -mt-16"></div>

        {/* Top Info */}
        <div className="flex justify-between items-center mb-6">
          <span className={`px-2.5 py-1 text-[11px] font-label-bold rounded border ${
            quiz.color === "primary"
              ? "bg-primary-container/20 text-primary border-primary/20"
              : quiz.color === "secondary"
              ? "bg-secondary-container/20 text-secondary border-secondary/20"
              : "bg-tertiary-container/20 text-tertiary border-tertiary/20"
          }`}>
            {quiz.category}
          </span>
          <span className="font-body-sm text-xs text-on-surface-variant">
            Question {currentIndex + 1} of {quiz.questions.length}
          </span>
        </div>

        {/* Dynamic Progress indicator bar */}
        <div className="w-full h-1 bg-surface-dim rounded-full mb-8 relative overflow-hidden">
          <div
            className={`absolute top-0 left-0 h-full transition-all duration-300 ${
              quiz.color === "primary"
                ? "bg-gradient-to-r from-primary to-secondary"
                : "bg-gradient-to-r from-secondary to-tertiary"
            }`}
            style={{ width: `${progressPercentage}%` }}
          />
        </div>

        {/* Question Text */}
        <h3 className="font-headline-md text-xl md:text-2xl text-on-surface font-semibold mb-8 leading-relaxed">
          {currentQuestion.question}
        </h3>

        {/* 4 Options Grid */}
        <div className="grid grid-cols-1 gap-4 mb-8">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedOption === idx;
            const isCorrectAnswer = idx === currentQuestion.correctAnswer;

            let optionStyle = "border-white/5 bg-surface/50 hover:bg-surface-container-high hover:border-white/10";
            let indicatorStyle = "border-white/20 text-on-surface-variant";

            if (!isLocked) {
              if (isSelected) {
                optionStyle = "border-primary/60 bg-primary-container/10 active-glow";
                indicatorStyle = "bg-primary text-on-primary border-primary";
              }
            } else {
              // Locked view: Show answers
              if (isCorrectAnswer) {
                // Correct choice
                optionStyle = "border-secondary/60 bg-secondary-container/20 shadow-[0_0_15px_rgba(0,255,204,0.15)]";
                indicatorStyle = "bg-secondary text-on-secondary border-secondary";
              } else if (isSelected && !isCorrectAnswer) {
                // User picked wrong
                optionStyle = "border-error/60 bg-error-container/20 shadow-[0_0_15px_rgba(255,68,68,0.15)]";
                indicatorStyle = "bg-error text-on-error border-error";
              } else {
                optionStyle = "border-white/5 opacity-50 bg-surface/30";
              }
            }

            return (
              <button
                key={idx}
                disabled={isLocked}
                onClick={() => handleOptionSelect(idx)}
                className={`flex items-center gap-4 text-left p-4.5 rounded-xl border transition-all active:scale-[0.99] group ${optionStyle}`}
              >
                <div className={`w-8 h-8 rounded-lg border flex items-center justify-center font-label-bold text-sm transition-all ${indicatorStyle}`}>
                  {String.fromCharCode(65 + idx)}
                </div>
                <span className="font-body-base text-on-surface py-0.5 leading-snug">{option}</span>
              </button>
            );
          })}
        </div>

        {/* Explanation display block when locked */}
        {isLocked && (
          <div className="p-4 rounded-xl bg-surface-container-high border border-white/5 mb-8 animate-fade-in">
            <div className="flex items-start gap-2.5">
              {selectedOption === currentQuestion.correctAnswer ? (
                <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              ) : (
                <AlertCircle className="w-5 h-5 text-error flex-shrink-0 mt-0.5" />
              )}
              <div>
                <p className={`font-semibold text-sm ${
                  selectedOption === currentQuestion.correctAnswer ? "text-secondary" : "text-error"
                }`}>
                  {selectedOption === currentQuestion.correctAnswer ? "Correct Answer!" : "Incorrect Answer"}
                </p>
                <p className="font-body-sm text-xs text-on-surface-variant mt-1 leading-relaxed">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Submissions & Continuation Controls */}
        <div className="flex justify-end">
          {!isLocked ? (
            <button
              onClick={handleSubmitAnswer}
              disabled={selectedOption === null}
              className="px-6 py-3 bg-primary text-on-primary font-label-bold text-sm rounded-xl cursor-pointer hover:bg-primary-container active:scale-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed hover:shadow-lg hover:shadow-primary/20 flex items-center gap-2"
            >
              Verify Answer
              <span className="material-symbols-outlined text-[16px]">done</span>
            </button>
          ) : (
            <button
              onClick={handleNext}
              className="px-6 py-3 bg-secondary text-on-secondary font-label-bold text-sm rounded-xl cursor-pointer hover:bg-secondary/85 active:scale-95 transition-all shadow-[0_0_15px_rgba(0,255,204,0.2)] flex items-center gap-2 group"
            >
              {currentIndex + 1 < quiz.questions.length ? "Next Question" : "Finish Quiz"}
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
