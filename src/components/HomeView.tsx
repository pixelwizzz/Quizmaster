import { Quiz, QuizProgress, LeaderboardPlayer, UserStats } from "../types";
import { Star, History, Lightbulb, Play, AlertCircle, Sparkles, Trophy } from "lucide-react";
import { playSound } from "../utils/audio";

interface HomeViewProps {
  userStats: UserStats;
  quizzes: Quiz[];
  progresses: Record<string, QuizProgress>;
  leaderboard: LeaderboardPlayer[];
  onStartQuiz: (quizId: string, resume?: boolean) => void;
  onNavigateTab: (tab: "explore" | "leaderboard" | "profile") => void;
}

export default function HomeView({
  userStats,
  quizzes,
  progresses,
  leaderboard,
  onStartQuiz,
  onNavigateTab,
}: HomeViewProps) {
  // Find which quizzes have active resume progress
  const activeResumes = Object.values(progresses).filter(
    (p) => p.questionsCompleted < p.totalQuestions
  );

  // Fallback preset recommendations if not playing
  const recommendedQuizzes = quizzes.filter(
    (q) => !progresses[q.id] || progresses[q.id].questionsCompleted === 0
  ).slice(0, 3);

  // Milestone Progress Bar Calculation
  // Level threshold: 1000 XP per level. Current XP relative to next level:
  const xpInCurrentLevel = userStats.xp % 1000;
  const xpLeftToNext = 1000 - xpInCurrentLevel;
  const milestonePercent = Math.min((xpInCurrentLevel / 1000) * 100, 100);

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 md:gap-8">
      {/* Left Column: Dashboard Content */}
      <div className="xl:col-span-8 flex flex-col gap-6 md:gap-8">
        
        {/* Greeting Section */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 glass-panel rounded-2xl p-6 md:p-8 relative overflow-hidden">
          {/* Neon background blur */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
          
          <div className="relative z-10">
            <p className="font-body-base text-body-base text-on-surface-variant mb-1 text-sm">Welcome back,</p>
            <h2 className="font-display-lg text-4xl md:text-5xl text-on-surface font-extrabold tracking-tight">
              {userStats.name}!
            </h2>
            <p className="font-body-sm text-body-sm text-secondary mt-2.5 flex items-center gap-1.5 font-medium">
              <span className="material-symbols-outlined text-[18px]" style={{ fontVariationSettings: "'FILL' 1" }}>local_fire_department</span>
              {userStats.streak} Day Streak
            </p>
          </div>
          
          <div className="relative z-10 flex gap-4 w-full md:w-auto">
            <div className="bg-surface-container-high rounded-xl p-4 flex-1 md:w-32 border border-white/5">
              <p className="font-label-bold text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Level</p>
              <p className="font-headline-md text-2xl font-bold text-primary">{userStats.level}</p>
            </div>
            <div className="bg-surface-container-high rounded-xl p-4 flex-1 md:w-32 border border-white/5">
              <p className="font-label-bold text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Total XP</p>
              <p className="font-headline-md text-2xl font-bold text-secondary">{userStats.xp}</p>
            </div>
          </div>
        </header>

        {/* Level Milestone Section */}
        <section className="glass-panel rounded-2xl p-6">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-title-lg text-base md:text-lg text-on-surface font-semibold">Next Milestone</h3>
            <span className="font-body-sm text-xs text-on-surface-variant font-medium">Level {userStats.level + 1}</span>
          </div>
          
          {/* Milestone bar track */}
          <div className="w-full bg-surface-dim h-4 rounded-full overflow-hidden shadow-inner border border-white/5 relative">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-550" 
              style={{ width: `${milestonePercent}%` }}
            />
            {/* Soft inner glow */}
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-primary to-secondary rounded-full blur-xs opacity-50" 
              style={{ width: `${milestonePercent}%` }}
            />
          </div>
          <p className="font-body-sm text-right mt-2 text-xs text-on-surface-variant font-medium">
            {xpLeftToNext} XP to go
          </p>
        </section>

        {/* Resuming Previous Quizzes */}
        {activeResumes.length > 0 && (
          <section>
            <h3 className="font-title-lg text-base md:text-lg text-on-surface mb-4 flex items-center gap-2 font-semibold">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>history</span>
              Pick up where you left off
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeResumes.map((prog) => {
                const q = quizzes.find((qz) => qz.id === prog.quizId);
                if (!q) return null;
                const completedPercent = (prog.questionsCompleted / prog.totalQuestions) * 100;
                
                return (
                  <div key={q.id} className="glass-panel rounded-xl p-5 hover:border-primary/40 transition-all cursor-pointer group">
                    <div className="flex items-start justify-between mb-3">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center text-sm transition-transform group-hover:scale-105 ${
                        q.color === "primary" ? "bg-primary-container/20 text-primary" : "bg-secondary-container/20 text-secondary"
                      }`}>
                        <span className="material-symbols-outlined" style={{ fontSize: "24px", fontVariationSettings: "'FILL' 1" }}>
                          {q.icon}
                        </span>
                      </div>
                      <span className="bg-surface-dim text-on-surface-variant font-label-bold text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-md border border-white/10">
                        {q.category}
                      </span>
                    </div>
                    
                    <h4 className="font-title-lg text-base md:text-lg font-bold text-on-surface mb-1 group-hover:text-primary transition-colors">
                      {q.title}
                    </h4>
                    <p className="font-body-sm text-xs text-on-surface-variant mb-4 font-medium">
                      {prog.questionsCompleted}/{prog.totalQuestions} Questions Completed
                    </p>
                    
                    <div className="w-full bg-surface-dim h-1.5 rounded-full mb-4">
                      <div 
                        className={`h-full rounded-full ${q.color === "primary" ? "bg-primary" : "bg-secondary"}`} 
                        style={{ width: `${completedPercent}%` }}
                      />
                    </div>
                    
                    <button
                      onClick={() => {
                        playSound("click");
                        onStartQuiz(q.id, true);
                      }}
                      className={`w-full py-2 bg-surface-container-high text-sm font-label-bold rounded-lg transition-all border flex items-center justify-center gap-2 ${
                        q.color === "primary" 
                          ? "hover:bg-primary hover:text-on-primary text-primary border-primary/20 hover:border-primary" 
                          : "hover:bg-secondary hover:text-on-secondary text-secondary border-secondary/20 hover:border-secondary"
                      }`}
                    >
                      Resume Quiz
                      <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Suggested/Recommended Quizzes */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-title-lg text-base md:text-lg text-on-surface flex items-center gap-2 font-semibold">
              <span className="material-symbols-outlined text-tertiary" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
              Recommended for You
            </h3>
            <button 
              onClick={() => {
                playSound("click");
                onNavigateTab("explore");
              }}
              className="text-primary font-body-sm text-xs font-bold hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedQuizzes.map((q) => (
              <div 
                key={q.id}
                className="glass-panel rounded-xl overflow-hidden group cursor-pointer border border-transparent hover:border-primary/30 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="h-32 bg-surface-container-highest relative overflow-hidden">
                    {q.image ? (
                      <img 
                        alt={q.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" 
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
                    <span className="absolute bottom-2 right-2 bg-surface-dim/80 backdrop-blur-xs text-on-surface font-label-bold text-[10px] px-2 py-0.5 rounded">
                      {q.durationMins} Mins
                    </span>
                  </div>
                  
                  <div className="p-4">
                    <h4 className="font-title-lg text-sm md:text-base font-bold text-on-surface mb-1 truncate">
                      {q.title}
                    </h4>
                    <p className="font-body-sm text-xs text-on-surface-variant font-medium mb-3">{q.category}</p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <div className="flex justify-between items-center mb-4">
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
                    className="w-full py-1.5 text-xs font-label-bold bg-primary/10 hover:bg-primary text-primary hover:text-on-primary transition-all rounded-lg border border-primary/20 flex items-center justify-center gap-1.5"
                  >
                    <span className="material-symbols-outlined text-[14px]">play_arrow</span>
                    Start Quiz
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Right Column: Leaderboard Widget */}
      <aside className="xl:col-span-4 flex flex-col gap-6">
        <div className="glass-panel rounded-2xl p-6 h-full flex flex-col relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-48 bg-secondary/10 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 flex justify-between items-center mb-6 border-b border-white/5 pb-4">
            <h3 className="font-title-lg text-base md:text-lg text-on-surface flex items-center gap-2 font-semibold">
              <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>workspace_premium</span>
              Global Top 5
            </h3>
            <div className="bg-surface-container-high rounded-lg p-1 flex">
              <button 
                onClick={() => {
                  playSound("click");
                  onNavigateTab("leaderboard");
                }}
                className="px-2 py-1 rounded-md bg-surface-dim hover:text-on-surface text-on-surface-variant font-label-bold text-[9px] uppercase tracking-wider hover:cursor-pointer"
              >
                All Time
              </button>
            </div>
          </div>

          <ul className="relative z-10 flex flex-col gap-3 flex-1">
            {leaderboard.slice(0, 5).map((player) => {
              const isFirst = player.rank === 1;
              return (
                <li 
                  key={player.rank}
                  className={`flex items-center gap-3 p-3 rounded-xl transition-all relative overflow-hidden ${
                    isFirst 
                      ? "bg-gradient-to-r from-surface-container-highest to-transparent border border-secondary/20 shadow-[inset_0_0_12px_rgba(0,255,204,0.05)]" 
                      : player.isCurrentUser
                      ? "bg-primary-container/10 border border-primary/20"
                      : "hover:bg-surface-container-highest"
                  }`}
                >
                  {isFirst && <div className="absolute left-0 top-0 bottom-0 w-1 bg-secondary"></div>}
                  
                  <span className={`font-headline-md text-base md:text-lg w-6 text-center font-bold ${
                    isFirst 
                      ? "text-secondary" 
                      : player.rank === 3 
                      ? "text-tertiary" 
                      : "text-on-surface-variant"
                  }`}>
                    {player.rank}
                  </span>

                  {player.avatar ? (
                    <div className="w-10 h-10 rounded-full bg-surface-bright border border-white/10 overflow-hidden flex-shrink-0">
                      <img 
                        alt={player.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover" 
                        src={player.avatar} 
                      />
                    </div>
                  ) : (
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold font-display text-sm flex-shrink-0 ${player.colorClass ?? "bg-surface-variant text-on-surface-variant"}`}>
                      {player.initials}
                    </div>
                  )}

                  <div className="flex-1 min-w-0">
                    <p className={`font-medium text-sm truncate ${player.isCurrentUser ? "text-primary font-bold" : "text-on-surface"}`}>
                      {player.name}
                      {player.isCurrentUser && " (You)"}
                    </p>
                    <p className="font-body-sm text-[11px] text-on-surface-variant font-medium">Lvl {player.level}</p>
                  </div>

                  <div className="text-right">
                    <p className={`font-label-bold text-xs font-bold ${isFirst ? "text-primary" : "text-on-surface"}`}>
                      {(player.xp / 1000).toFixed(1)}k
                    </p>
                    <p className="font-body-sm text-[9px] text-on-surface-variant uppercase font-medium">XP</p>
                  </div>
                </li>
              );
            })}
          </ul>

          {/* Current User Relative Rank Footnote */}
          <div className="mt-4 pt-4 border-t border-white/5 relative z-10">
            <p className="font-label-bold text-[9px] text-on-surface-variant uppercase tracking-wider mb-2 text-center font-medium">Your Rank</p>
            <div className="flex items-center justify-between bg-primary-container/10 border border-primary/20 rounded-xl p-3">
              <div className="flex items-center gap-3">
                <span className="font-headline text-sm font-bold text-primary w-8 text-center">{userStats.rank}</span>
                <div className="w-8 h-8 rounded-full border border-primary/30 overflow-hidden flex-shrink-0">
                  <img 
                    alt="Your avatar profile" 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover" 
                    src={userStats.avatar} 
                  />
                </div>
                <span className="font-medium text-xs text-on-surface">{userStats.name}</span>
              </div>
              <p className="font-label-bold text-xs text-primary font-bold">{(userStats.xp / 1000).toFixed(1)}k XP</p>
            </div>
          </div>
        </div>
      </aside>
    </div>
  );
}
