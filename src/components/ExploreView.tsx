import React, { useState } from "react";
import { Quiz, QuizProgress } from "../types";
import { Star, Search, Filter, Sparkles, Wand2, Zap, Play } from "lucide-react";
import { playSound } from "../utils/audio";
import { generateProceduralQuiz } from "../utils/quizGenerator";

interface ExploreViewProps {
  quizzes: Quiz[];
  progresses: Record<string, QuizProgress>;
  onStartQuiz: (quizId: string) => void;
  onAddCustomQuiz: (quiz: Quiz) => void;
}

export default function ExploreView({
  quizzes,
  progresses,
  onStartQuiz,
  onAddCustomQuiz,
}: ExploreViewProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [customTopic, setCustomTopic] = useState("");
  const [isSynthesizing, setIsSynthesizing] = useState(false);

  const categories = ["All", "Science", "Geography", "Technology", "Arts", "History"];

  // Filter quizzes based on input
  const filteredQuizzes = quizzes.filter((q) => {
    const matchesSearch = q.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          q.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          q.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "All" || q.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSynthesize = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customTopic.trim()) return;
    
    playSound("click");
    setIsSynthesizing(true);
    
    // Simulate dynamic cyberpunk synthesizer loading
    setTimeout(() => {
      const generated = generateProceduralQuiz(customTopic);
      setIsSynthesizing(false);
      setCustomTopic("");
      onAddCustomQuiz(generated);
      playSound("levelup");
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-8">
      
      {/* Top Search & Filter Bar */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-display-lg text-2xl md:text-3xl font-extrabold text-on-surface">
            Explore Quizzes
          </h2>
          <p className="font-body-sm text-xs text-on-surface-variant font-medium mt-1">
            Browse through preset challenges or formulate your own custom topics.
          </p>
        </div>

        {/* Search Input Bar */}
        <div className="relative w-full md:w-80">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search quizzes, categories..."
            className="w-full bg-surface-container border border-white/5 pl-10 pr-4 py-2.5 rounded-xl font-body-sm text-sm text-on-surface focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/30 transition-all font-medium"
          />
        </div>
      </header>

      {/* Categories Horizontal Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => {
                playSound("click");
                setSelectedCategory(cat);
              }}
              className={`px-4.5 py-2 rounded-xl text-sm font-label-bold cursor-pointer transition-all ${
                isActive
                  ? "bg-primary text-on-primary font-bold shadow-[0_0_12px_rgba(255,45,120,0.3)]"
                  : "bg-surface-container text-on-surface-variant border border-white/5 hover:bg-surface-container-highest"
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Grid: Custom Topic Synthesizer Box & Preset Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Neon Cyberpunk Custom Formulator Card */}
        <div className="glass-panel rounded-2xl p-6 border-dashed border-primary/30 bg-gradient-to-b from-primary/5 to-transparent flex flex-col justify-between relative overflow-hidden md:col-span-1 min-h-[300px]">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>
          
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-8 rounded-lg bg-primary-container/30 text-primary flex items-center justify-center">
                <Wand2 className="w-4.5 h-4.5 animate-pulse" />
              </span>
              <span className="font-label-bold text-[10px] text-primary uppercase tracking-wider font-bold">Custom Lab</span>
            </div>

            <h3 className="font-title-lg text-lg text-on-surface font-semibold mb-2">Quiz Formulator</h3>
            <p className="font-body-sm text-xs text-on-surface-variant leading-relaxed mb-6 font-medium">
              Formulate a dedicated quiz for any custom subject! Enter a topic like "Space Travel" or "TypeScript OOP."
            </p>
          </div>

          <form onSubmit={handleSynthesize} className="flex flex-col gap-3">
            <input
              type="text"
              required
              disabled={isSynthesizing}
              value={customTopic}
              onChange={(e) => setCustomTopic(e.target.value)}
              placeholder="e.g. JavaScript Promises"
              className="w-full bg-surface-dim border border-primary/20 hover:border-primary/40 focus:border-primary/70 px-4 py-2.5 rounded-xl font-body-sm text-xs text-on-surface focus:outline-none placeholder-on-surface-variant/40 disabled:opacity-50 transition-colors font-medium font-mono"
            />
            
            <button
              type="submit"
              disabled={isSynthesizing || !customTopic.trim()}
              className="w-full h-11 bg-primary text-on-primary font-label-bold text-xs font-bold rounded-xl active:scale-[0.98] transition-all hover:bg-primary-container disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(255,45,120,0.3)]"
            >
              {isSynthesizing ? (
                <>
                  <div className="w-4.5 h-4.5 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />
                  Synthesizing...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Formulate Quiz
                </>
              )}
            </button>
          </form>
        </div>

        {/* Render Preset / Custom formulated quizzes */}
        {filteredQuizzes.length > 0 ? (
          filteredQuizzes.map((q) => {
            const hasPlayed = progresses[q.id];
            const isCompleted = hasPlayed && hasPlayed.questionsCompleted >= hasPlayed.totalQuestions;
            
            return (
              <div
                key={q.id}
                className="glass-panel rounded-2xl overflow-hidden group flex flex-col justify-between hover:border-primary/40 transition-all border border-white/5 bg-surface-container-low"
              >
                <div>
                  <div className="h-36 bg-surface-container-highest relative overflow-hidden">
                    {q.image ? (
                      <img
                        alt={q.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-50 group-hover:opacity-[0.85] transition-opacity"
                        src={q.image}
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-surface-container-high to-surface-container flex items-center justify-center">
                        <span className="material-symbols-outlined text-[48px] text-surface-variant">
                          {q.icon}
                        </span>
                      </div>
                    )}
                    
                    <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low to-transparent"></div>
                    
                    <span className="absolute bottom-3 right-3 bg-surface-dim/80 backdrop-blur-xs text-on-surface font-label-bold text-[10px] px-2.5 py-1 rounded border border-white/5 font-mono">
                      {q.durationMins} MINS
                    </span>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <span className={`px-2 py-0.5 text-[9px] font-label-bold uppercase tracking-wider rounded border ${
                        q.color === "primary"
                          ? "bg-primary-container/20 text-primary border-primary/20"
                          : q.color === "secondary"
                          ? "bg-secondary-container/20 text-secondary border-secondary/20"
                          : "bg-tertiary-container/20 text-tertiary border-tertiary/20"
                      }`}>
                        {q.category}
                      </span>
                      {hasPlayed && (
                        <span className={`text-[10px] font-semibold font-body-sm ${
                          isCompleted ? "text-secondary" : "text-primary"
                        }`}>
                          {isCompleted ? "Completed" : "In Progress"}
                        </span>
                      )}
                    </div>

                    <h4 className="font-title-lg text-base font-bold text-on-surface mb-2 group-hover:text-primary transition-colors">
                      {q.title}
                    </h4>
                    <p className="font-body-sm text-xs text-on-surface-variant font-medium leading-relaxed line-clamp-2">
                      {q.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0">
                  <div className="flex justify-between items-center mb-4 pt-3 border-t border-white/5">
                    <span className="text-tertiary font-label-bold text-xs flex items-center gap-1 font-bold">
                      <Star className="w-3.5 h-3.5 fill-tertiary text-tertiary" />
                      {q.rating}
                    </span>
                    <span className="text-primary font-label-bold text-xs font-bold">+{q.xpValue} XP</span>
                  </div>

                  <button
                    onClick={() => {
                      playSound("click");
                      onStartQuiz(q.id);
                    }}
                    className={`w-full py-2.5 font-label-bold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all active:scale-[0.98] ${
                      isCompleted
                        ? "bg-surface-container-high hover:bg-surface-container-highest text-on-surface border border-white/10"
                        : "bg-primary text-on-primary hover:bg-primary-container shadow-[0_0_12px_rgba(255,45,120,0.15)]"
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <span className="material-symbols-outlined text-[16px]">replay</span>
                        Replay Quiz
                      </>
                    ) : hasPlayed ? (
                      <>
                        <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                        Resume Quiz
                      </>
                    ) : (
                      <>
                        <span className="material-symbols-outlined text-[16px]">play_arrow</span>
                        Start Quiz
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })
        ) : (
          <div className="col-span-1 md:col-span-3 py-16 text-center">
            <span className="material-symbols-outlined text-[48px] text-on-surface-variant opacity-60 mb-2">
              quiz
            </span>
            <p className="font-title-lg text-base text-on-surface font-semibold">No Quizzes Found</p>
            <p className="font-body-sm text-xs text-on-surface-variant font-medium mt-1">
              Try altering your category filters or search keywords.
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
