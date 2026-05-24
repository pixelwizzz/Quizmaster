import { useState, useEffect } from "react";
import { Quiz, QuizProgress, UserStats, LeaderboardPlayer } from "./types";
import { PRESET_QUIZZES } from "./data/quizzes";
import { playSound } from "./utils/audio";

import HomeView from "./components/HomeView";
import ExploreView from "./components/ExploreView";
import LeaderboardView from "./components/LeaderboardView";
import ProfileView from "./components/ProfileView";
import QuizPlayer from "./components/QuizPlayer";

import { 
  Trophy, 
  Award, 
  Sparkles, 
  RefreshCw, 
  GraduationCap, 
  Zap, 
  Menu, 
  X, 
  Bell, 
  Settings,
  Flame,
  Home as HomeIcon,
  Compass,
  Trophy as LeaderboardIcon,
  User,
  Play
} from "lucide-react";

export default function App() {
  // Navigation layout
  const [activeTab, setActiveTab] = useState<"home" | "explore" | "leaderboard" | "profile">("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Gamified states
  const [quizzes, setQuizzes] = useState<Quiz[]>(PRESET_QUIZZES);
  
  // Initialize standard User state mirroring the mock screen Alex (Level 12 • 2400 XP)
  const [userStats, setUserStats] = useState<UserStats>(() => {
    const saved = localStorage.getItem("qm_user_stats");
    if (saved) return JSON.parse(saved);
    return {
      name: "Alex",
      level: 12,
      xp: 2400,
      streak: 3,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO1bPvR9SePzJyImt-fTDTWnwHeSCVYRA2da1_m_cGyw0tuZD2HG2xBQls6-a60l2Q_JYKiu0t3N0kd1-g9QR0iHoqxCkgQcF1QBV0aSDm20vffcKypESjDDhx8G05KO1I3hCq11JDSx4YgLjELLZroKVW1wk0Nzbi_b2XSec-qpe0WCKPiBGdG5vstPsWHniDSvf_Qxl0tbvHpTxCDiUIcYDWlf7grB6wax70pR5jNgBor2Acz6lE1LLndm2aaOiiCwZvrCfDqa4",
      rank: 142
    };
  });

  // Pre-load mock resume progresses matching the design screenshot
  const [progresses, setProgresses] = useState<Record<string, QuizProgress>>(() => {
    const saved = localStorage.getItem("qm_quizzes_progress");
    if (saved) return JSON.parse(saved);
    return {
      quantum_physics: {
        quizId: "quantum_physics",
        questionsCompleted: 7,
        totalQuestions: 10,
        answers: { 0: 1, 1: 0, 2: 2, 3: 1, 4: 2, 5: 0 },
        currentQuestionIndex: 7,
        lastPlayed: new Date().toISOString()
      },
      european_capitals: {
        quizId: "european_capitals",
        questionsCompleted: 2,
        totalQuestions: 15,
        answers: { 0: 2, 1: 1 },
        currentQuestionIndex: 2,
        lastPlayed: new Date().toISOString()
      }
    };
  });

  // Player session state
  const [activePlayingQuiz, setActivePlayingQuiz] = useState<Quiz | null>(null);
  const [playingResumeProgress, setPlayingResumeProgress] = useState<QuizProgress | undefined>(undefined);

  // Overlays / Celebration views state
  const [showLevelUpAlert, setShowLevelUpAlert] = useState<number | null>(null); // holds level number
  const [lastFinishedQuizResults, setLastFinishedQuizResults] = useState<{
    quizTitle: string;
    score: number;
    total: number;
    xpEarned: number;
  } | null>(null);

  // Serialize states to storage
  useEffect(() => {
    localStorage.setItem("qm_user_stats", JSON.stringify(userStats));
  }, [userStats]);

  useEffect(() => {
    localStorage.setItem("qm_quizzes_progress", JSON.stringify(progresses));
  }, [progresses]);

  // Combined real-time leaderboard (Marcus, Sarah, David, Elena, TriviaKing and dynamic User)
  const [leaderboard, setLeaderboard] = useState<LeaderboardPlayer[]>([
    { rank: 1, name: "Marcus_Pro", level: 42, xp: 15200, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuApgUQDhQhuLCf2kvIUsuHe2sqWNd04Q_MZg9yZ44x8bb8Mrp84BzDDhWi8sGrunmv6BUq2AYVDvjDczHC-_6_ql0iC_yD1O4OBL3nRrDXr6G6x-_1a6nKBTjg0zuS5DrZEa-2OPJfxTjnLX1HjRcLAigdTpYYztS-ErInMJD63BX2C3xwH1jhMDo_n8Zq6M0kShMRhGnC9NI51oDa-RLCPEpC5V8qCAVqo1h8APTbuKLtpq52u0216tJcD3o6ZNawrLwvJ9ytJ7uM" },
    { rank: 2, name: "SarahGenius", level: 38, xp: 14800, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwlEMScH-Nghd03tTo3VFRrwanSdomJrl6sM43zm18pKsIwjQqUL1DiV8-nEbLeS7-emgD--sPCfP0QX8gKhahB7_6DThn8wXgn4FQuSYRbfJbtjKkNoOtHMv58v96H-zs7R9ZitcwDvJsG3lQeHUOYe66MOVCoNOALvbxuEcMpBnZNxrqZHp5fF8Uz2O3lJykzvKXq5Tvsh3MeVE70aXciG9lgkVboRu0MkIAZszaQRy3mzzdYbYn3kFiUoSgoK_FClrGp0e9ASw" },
    { rank: 3, name: "David_Brain", level: 35, xp: 12100, initials: "D", colorClass: "bg-tertiary/10 text-tertiary" },
    { rank: 4, name: "ElenaKnows", level: 33, xp: 11500, initials: "E", colorClass: "bg-surface-variant text-on-surface-variant" },
    { rank: 5, name: "TriviaKing", level: 31, xp: 10900, initials: "T", colorClass: "bg-surface-variant text-on-surface-variant" }
  ]);

  // Adjust leaderboard rank dynamically based on User's current XP
  useEffect(() => {
    // Standard mock user ranges
    // User stats original points: 2,400 XP -> Rank #142
    // Let's formulate a mock formula where Alex's rank changes based on points!
    // At 2400 XP, rank is 142.
    // If user earns more points, we reduce rank index closer to #1!
    const baseRank = 142;
    const initialPoints = 2400;
    const currentPointsEarned = userStats.xp - initialPoints;
    
    // Scale: Every 15 XP reduces rank by 1 spot
    const newRank = Math.max(6, baseRank - Math.floor(currentPointsEarned / 12));
    
    setUserStats((prev) => {
      if (prev.rank !== newRank) {
        return { ...prev, rank: newRank };
      }
      return prev;
    });

    // We can inject user in leaderboard list if they reach top tier! (> 10k XP)
    if (userStats.xp > 10000) {
      const topTierLeaderboard: LeaderboardPlayer[] = [
        { rank: 1, name: "Marcus_Pro", level: 42, xp: 15200, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuApgUQDhQhuLCf2kvIUsuHe2sqWNd04Q_MZg9yZ44x8bb8Mrp84BzDDhWi8sGrunmv6BUq2AYVDvjDczHC-_6_ql0iC_yD1O4OBL3nRrDXr6G6x-_1a6nKBTjg0zuS5DrZEa-2OPJfxTjnLX1HjRcLAigdTpYYztS-ErInMJD63BX2C3xwH1jhMDo_n8Zq6M0kShMRhGnC9NI51oDa-RLCPEpC5V8qCAVqo1h8APTbuKLtpq52u0216tJcD3o6ZNawrLwvJ9ytJ7uM" },
        { rank: 2, name: "SarahGenius", level: 38, xp: 14800, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwlEMScH-Nghd03tTo3VFRrwanSdomJrl6sM43zm18pKsIwjQqUL1DiV8-nEbLeS7-emgD--sPCfP0QX8gKhahB7_6DThn8wXgn4FQuSYRbfJbtjKkNoOtHMv58v96H-zs7R9ZitcwDvJsG3lQeHUOYe66MOVCoNOALvbxuEcMpBnZNxrqZHp5fF8Uz2O3lJykzvKXq5Tvsh3MeVE70aXciG9lgkVboRu0MkIAZszaQRy3mzzdYbYn3kFiUoSgoK_FClrGp0e9ASw" },
        { rank: 3, name: "David_Brain", level: 35, xp: 12100, initials: "D", colorClass: "bg-tertiary/10 text-tertiary" },
        { rank: 4, name: userStats.name, level: userStats.level, xp: userStats.xp, avatar: userStats.avatar, isCurrentUser: true },
        { rank: 5, name: "ElenaKnows", level: 33, xp: 11500, initials: "E", colorClass: "bg-surface-variant text-on-surface-variant" },
        { rank: 6, name: "TriviaKing", level: 31, xp: 10900, initials: "T", colorClass: "bg-surface-variant text-on-surface-variant" }
      ];
      
      // Sort by XP
      const sorted = topTierLeaderboard
        .sort((a,b) => b.xp - a.xp)
        .map((player, idx) => ({ ...player, rank: idx + 1 }));
      setLeaderboard(sorted);
    } else {
      // User is far down, combine user as ranking card at footer
      const standardList: LeaderboardPlayer[] = [
        { rank: 1, name: "Marcus_Pro", level: 42, xp: 15200, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuApgUQDhQhuLCf2kvIUsuHe2sqWNd04Q_MZg9yZ44x8bb8Mrp84BzDDhWi8sGrunmv6BUq2AYVDvjDczHC-_6_ql0iC_yD1O4OBL3nRrDXr6G6x-_1a6nKBTjg0zuS5DrZEa-2OPJfxTjnLX1HjRcLAigdTpYYztS-ErInMJD63BX2C3xwH1jhMDo_n8Zq6M0kShMRhGnC9NI51oDa-RLCPEpC5V8qCAVqo1h8APTbuKLtpq52u0216tJcD3o6ZNawrLwvJ9ytJ7uM" },
        { rank: 2, name: "SarahGenius", level: 38, xp: 14800, avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCwlEMScH-Nghd03tTo3VFRrwanSdomJrl6sM43zm18pKsIwjQqUL1DiV8-nEbLeS7-emgD--sPCfP0QX8gKhahB7_6DThn8wXgn4FQuSYRbfJbtjKkNoOtHMv58v96H-zs7R9ZitcwDvJsG3lQeHUOYe66MOVCoNOALvbxuEcMpBnZNxrqZHp5fF8Uz2O3lJykzvKXq5Tvsh3MeVE70aXciG9lgkVboRu0MkIAZszaQRy3mzzdYbYn3kFiUoSgoK_FClrGp0e9ASw" },
        { rank: 3, name: "David_Brain", level: 35, xp: 12100, initials: "D", colorClass: "bg-tertiary/10 text-tertiary" },
        { rank: 4, name: "ElenaKnows", level: 33, xp: 11500, initials: "E", colorClass: "bg-surface-variant text-on-surface-variant" },
        { rank: 5, name: "TriviaKing", level: 31, xp: 10900, initials: "T", colorClass: "bg-surface-variant text-on-surface-variant" },
        { rank: userStats.rank, name: userStats.name, level: userStats.level, xp: userStats.xp, avatar: userStats.avatar, isCurrentUser: true }
      ];
      setLeaderboard(standardList);
    }
  }, [userStats.xp, userStats.name, userStats.avatar]);

  // Complete a quiz & calculate level up mechanics
  const handleQuizFinished = (score: number, total: number, xpEarned: number) => {
    if (!activePlayingQuiz) return;

    // Save final progress completed
    const finalProgress: QuizProgress = {
      quizId: activePlayingQuiz.id,
      questionsCompleted: total,
      totalQuestions: total,
      answers: {},
      currentQuestionIndex: total,
      lastPlayed: new Date().toISOString()
    };
    
    setProgresses((prev) => ({
      ...prev,
      [activePlayingQuiz.id]: finalProgress
    }));

    // Formulate new score
    const nextXp = userStats.xp + xpEarned;
    // Calculate level up threshold -> Levels increment of 1000 XP
    const nextLevel = Math.floor(nextXp / 1000) + 10; // offset level to mirror level starting at 12

    setLastFinishedQuizResults({
      quizTitle: activePlayingQuiz.title,
      score,
      total,
      xpEarned
    });

    setUserStats((prev) => {
      const leveledUp = nextLevel > prev.level;
      if (leveledUp) {
        setShowLevelUpAlert(nextLevel);
        playSound("levelup");
      }
      return {
        ...prev,
        xp: nextXp,
        level: nextLevel,
        streak: prev.streak + 1 // increment streak on complete
      };
    });

    setActivePlayingQuiz(null);
    setPlayingResumeProgress(undefined);
  };

  const handleStartQuiz = (quizId: string, resume?: boolean) => {
    const target = quizzes.find((q) => q.id === quizId);
    if (!target) return;

    if (resume && progresses[quizId]) {
      setPlayingResumeProgress(progresses[quizId]);
    } else {
      setPlayingResumeProgress(undefined);
    }

    setActivePlayingQuiz(target);
    playSound("click");
  };

  // Add custom formulated quiz from custom formulator form
  const handleAddCustomQuiz = (customQuiz: Quiz) => {
    setQuizzes((prev) => [customQuiz, ...prev]);
    setActivePlayingQuiz(customQuiz);
    setActiveTab("explore");
  };

  // Profile functions
  const handleUpdateName = (newName: string) => {
    setUserStats((prev) => ({ ...prev, name: newName }));
  };

  const handleSelectAvatar = (url: string) => {
    setUserStats((prev) => ({ ...prev, avatar: url }));
  };

  const handleResetProgress = () => {
    localStorage.removeItem("qm_user_stats");
    localStorage.removeItem("qm_quizzes_progress");
    setUserStats({
      name: "Alex",
      level: 12,
      xp: 2400,
      streak: 3,
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBO1bPvR9SePzJyImt-fTDTWnwHeSCVYRA2da1_m_cGyw0tuZD2HG2xBQls6-a60l2Q_JYKiu0t3N0kd1-g9QR0iHoqxCkgQcF1QBV0aSDm20vffcKypESjDDhx8G05KO1I3hCq11JDSx4YgLjELLZroKVW1wk0Nzbi_b2XSec-qpe0WCKPiBGdG5vstPsWHniDSvf_Qxl0tbvHpTxCDiUIcYDWlf7grB6wax70pR5jNgBor2Acz6lE1LLndm2aaOiiCwZvrCfDqa4",
      rank: 142
    });
    setProgresses({});
    setActiveTab("home");
    playSound("correct");
  };

  const handleQuickPlay = () => {
    // Choose the first unplayed quiz
    const firstOption = quizzes.find((q) => !progresses[q.id]) || quizzes[0];
    handleStartQuiz(firstOption.id);
  };

  return (
    <div className="bg-background text-on-surface min-h-screen flex font-body-base antialiased selection:bg-primary/30">
      
      {/* 1. Sidebar desktop navigation */}
      <nav className="hidden lg:flex flex-col h-screen p-5 gap-2 bg-surface-container-low text-primary font-body-sm text-body-sm docked left-0 w-64 border-r border-white/5 shadow-xl fixed z-40">
        <div className="mb-8 px-4 flex items-center justify-between">
          <h1 className="font-headline-md text-2xl font-black tracking-tight text-primary uppercase bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent flex items-center gap-1.5 font-display mb-1.5 md:mb-0">
            <GraduationCap className="h-6 w-6 text-primary" />
            QuizMaster
          </h1>
        </div>
        
        {/* User Stats Card inside sidebar */}
        <div className="flex items-center gap-4 px-4 mb-8">
          <div className="w-11 h-11 rounded-full overflow-hidden border border-primary/30 shadow-md">
            <img 
              alt="User profile avatar" 
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover" 
              src={userStats.avatar} 
            />
          </div>
          <div>
            <p className="font-label-bold text-xs text-on-surface font-bold">{userStats.name}</p>
            <p className="font-body-sm text-xs text-on-surface-variant font-medium">Level {userStats.level} • {(userStats.xp / 1000).toFixed(1)}k XP</p>
          </div>
        </div>

        {/* Action Tabs Menu */}
        <ul className="flex flex-col gap-1.5 flex-grow">
          {[
            { id: "home", label: "Home", icon: "home" },
            { id: "explore", label: "Explore", icon: "explore" },
            { id: "leaderboard", label: "Leaderboard", icon: "leaderboard" },
            { id: "profile", label: "Profile", icon: "person" }
          ].map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <li key={tab.id}>
                <button
                  onClick={() => {
                    playSound("click");
                    setActiveTab(tab.id as any);
                    setMobileMenuOpen(false);
                  }}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? "bg-primary-container text-on-primary-container text-primary shadow-[0_4px_15px_rgba(255,45,120,0.15)]"
                      : "text-on-surface-variant hover:text-on-surface hover:bg-surface-container-highest"
                  }`}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive ? "'FILL' 1" : undefined }}>
                    {tab.icon}
                  </span>
                  {tab.label}
                </button>
              </li>
            );
          })}
        </ul>

        {/* Global start play button inside sidebar footer */}
        <button
          onClick={handleQuickPlay}
          className="mt-auto bg-primary text-on-primary font-title-lg font-bold text-base py-3 rounded-xl hover:bg-primary-container cursor-pointer transition-all hover:shadow-[0_0_20px_rgba(255,45,120,0.65)] active:scale-95 w-full flex items-center justify-center gap-2"
        >
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>play_arrow</span>
          Start Quiz
        </button>
      </nav>

      {/* 2. Responsive Mobile Top navigation bar */}
      <nav className="lg:hidden fixed top-0 left-0 w-full z-40 flex justify-between items-center px-6 h-16 bg-surface-container-low/90 backdrop-blur-md border-b border-white/5 font-body-base text-body-base">
        <h1 className="font-display text-lg font-extrabold text-primary tracking-tight uppercase flex items-center gap-1">
          <GraduationCap className="h-5 w-5 text-primary" />
          QuizMaster
        </h1>
        <div className="flex items-center gap-3.5">
          {/* Flame indicator */}
          <span className="text-secondary font-bold text-xs flex items-center gap-0.5">
            <Flame className="w-4 h-4 fill-secondary text-secondary animate-pulse" />
            {userStats.streak}
          </span>
          <button 
            onClick={() => { playSound("click"); setActiveTab("profile"); }}
            className="w-8 h-8 rounded-full overflow-hidden border border-primary/20"
          >
            <img src={userStats.avatar} alt="Mobile profile" className="w-full h-full object-cover" />
          </button>
        </div>
      </nav>

      {/* 3. Main Frame layout */}
      <main className="flex-1 lg:ml-64 p-5 md:p-10 pt-24 lg:pt-10 min-h-screen pb-24 lg:pb-10 max-w-7xl mx-auto w-full transition-all duration-300">
        
        {/* Render Quiz Player Session active */}
        {activePlayingQuiz ? (
          <QuizPlayer
            quiz={activePlayingQuiz}
            initialProgress={playingResumeProgress}
            onProgressUpdate={(prog) => {
              setProgresses((prev) => ({ ...prev, [activePlayingQuiz.id]: prog }));
            }}
            onComplete={handleQuizFinished}
            onCancel={() => {
              setActivePlayingQuiz(null);
              setPlayingResumeProgress(undefined);
            }}
          />
        ) : (
          /* Render Tabs views based on layout active selection */
          <div className="animate-fade-in">
            {activeTab === "home" && (
              <HomeView
                userStats={userStats}
                quizzes={quizzes}
                progresses={progresses}
                leaderboard={leaderboard}
                onStartQuiz={handleStartQuiz}
                onNavigateTab={setActiveTab}
              />
            )}

            {activeTab === "explore" && (
              <ExploreView
                quizzes={quizzes}
                progresses={progresses}
                onStartQuiz={handleStartQuiz}
                onAddCustomQuiz={handleAddCustomQuiz}
              />
            )}

            {activeTab === "leaderboard" && (
              <LeaderboardView leaderboard={leaderboard} />
            )}

            {activeTab === "profile" && (
              <ProfileView
                userStats={userStats}
                onUpdateName={handleUpdateName}
                onSelectAvatar={handleSelectAvatar}
                onResetProgress={handleResetProgress}
              />
            )}
          </div>
        )}
      </main>

      {/* 4. Bottom Tab Bar (Mobile Navigation Fallback) */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-3 py-2 pb-safe bg-surface-dim/95 backdrop-blur-md text-primary font-label h-16 border-t border-white/5 shadow-xl">
        {[
          { id: "home", label: "Home", icon: <HomeIcon className="w-5 h-5" /> },
          { id: "explore", label: "Explore", icon: <Compass className="w-5 h-5" /> },
          { id: "leaderboard", label: "Leaderboards", icon: <LeaderboardIcon className="w-5 h-5" /> },
          { id: "profile", label: "Profile", icon: <User className="w-5 h-5" /> }
        ].map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => {
                playSound("click");
                setActiveTab(item.id as any);
              }}
              className={`flex flex-col items-center justify-center flex-1 h-full rounded-2xl relative transition-all ${
                isActive ? "text-primary font-bold font-mono" : "text-on-surface-variant hover:text-on-surface"
              }`}
            >
              {item.icon}
              <span className="text-[10px] mt-1 tracking-wide">{item.label}</span>
              {isActive && <span className="absolute bottom-1 w-1 h-1 bg-primary rounded-full" />}
            </button>
          );
        })}
      </nav>

      {/* 5. LEVEL UP CELEBRATION MODAL OVERLAY */}
      {showLevelUpAlert !== null && (
        <div className="fixed inset-0 z-50 bg-background/90 backdrop-blur-lg flex items-center justify-center p-6 animate-fade-in">
          <div className="relative glass-panel rounded-3xl p-8 max-w-sm w-full text-center border-primary shadow-[0_0_50px_rgba(255,45,120,0.3)] flex flex-col items-center">
            
            {/* Spinning neon backdrop indicator */}
            <div className="absolute inset-0 bg-gradient-to-r from-primary/10 to-secondary/10 rounded-3xl animate-pulse -z-10" />
            
            <div className="w-20 h-20 bg-primary-container/20 border border-primary/40 rounded-full flex items-center justify-center text-primary mb-6 animate-bounce">
              <Sparkles className="w-10 h-10" />
            </div>

            <h2 className="font-display text-2xl md:text-3xl font-black text-primary leading-tight uppercase tracking-wider mb-2">
              Level Aligned!
            </h2>
            <p className="font-body-sm text-sm text-on-surface mb-6 font-medium">
              You advanced to Level <span className="text-secondary font-bold font-mono text-lg">{showLevelUpAlert}</span> inside the cyber grid system!
            </p>

            <button
              onClick={() => {
                playSound("click");
                setShowLevelUpAlert(null);
              }}
              className="w-full py-3 bg-secondary text-on-secondary font-label-bold text-sm rounded-xl cursor-pointer hover:bg-secondary/90 transition-colors shadow-[0_0_15px_rgba(0,255,204,0.3)] active:scale-95 text-center font-bold"
            >
              Acknowledge Upgrades
            </button>
          </div>
        </div>
      )}

      {/* 6. COMPLETED QUIZ RESULT SYSTEM MODAL OVERLAY */}
      {lastFinishedQuizResults !== null && (
        <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg flex items-center justify-center p-6 animate-fade-in">
          <div className="relative glass-panel rounded-3xl p-8 max-w-md w-full border-secondary shadow-[0_0_35px_rgba(0,255,204,0.15)]">
            
            <div className="absolute top-0 right-0 w-32 h-32 bg-secondary/5 rounded-full blur-2xl"></div>

            {/* Icon Banner */}
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 bg-secondary-container/20 border border-secondary/30 rounded-2xl flex items-center justify-center text-secondary">
                <Award className="w-8 h-8" />
              </div>
            </div>

            <p className="font-label-bold text-[10px] text-secondary uppercase tracking-wider text-center font-bold mb-1">Challenge Solved</p>
            <h3 className="font-display text-xl md:text-2xl font-bold text-on-surface text-center mb-6 leading-snug">
              {lastFinishedQuizResults.quizTitle}
            </h3>

            {/* Performance Stats Cards Grid */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-surface-container-high rounded-2xl p-4 text-center border border-white/5">
                <p className="font-label-bold text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Accuracy</p>
                <p className="font-headline-md text-2xl font-extrabold text-on-surface font-mono">
                  {lastFinishedQuizResults.score} <span className="text-sm font-normal text-on-surface-variant">/ {lastFinishedQuizResults.total}</span>
                </p>
              </div>
              <div className="bg-surface-container-high rounded-2xl p-4 text-center border border-white/5">
                <p className="font-label-bold text-[10px] text-on-surface-variant uppercase tracking-wider mb-1">Rewards Gained</p>
                <p className="font-headline-md text-2xl font-extrabold text-primary font-mono flex items-center justify-center gap-1 font-bold">
                  <Zap className="w-5.5 h-5.5 text-primary fill-primary animate-pulse" />
                  +{lastFinishedQuizResults.xpEarned} <span className="text-xs font-normal text-on-surface-variant">XP</span>
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                playSound("click");
                setLastFinishedQuizResults(null);
              }}
              className="w-full py-3 bg-primary text-on-primary font-label-bold text-sm rounded-xl cursor-pointer hover:bg-primary-container transition-colors shadow-[0_0_15px_rgba(255,45,120,0.35)] active:scale-95 text-center font-bold"
            >
              Continue to Workspace
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
