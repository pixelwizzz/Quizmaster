import React, { useState } from "react";
import { UserStats } from "../types";
import { Award, ShieldAlert, Sparkles, Trophy, Calendar, CheckSquare, Compass, Zap } from "lucide-react";
import { playSound } from "../utils/audio";

interface ProfileViewProps {
  userStats: UserStats;
  onUpdateName: (newName: string) => void;
  onResetProgress: () => void;
  onSelectAvatar: (avatarUrl: string) => void;
}

export default function ProfileView({
  userStats,
  onUpdateName,
  onResetProgress,
  onSelectAvatar,
}: ProfileViewProps) {
  const [nameInput, setNameInput] = useState(userStats.name);
  const [isEditing, setIsEditing] = useState(false);

  // Avatar presets using lovely, diverse Google public high-contrast URLs
  const avatarPresets = [
    "https://lh3.googleusercontent.com/aida-public/AB6AXuBO1bPvR9SePzJyImt-fTDTWnwHeSCVYRA2da1_m_cGyw0tuZD2HG2xBQls6-a60l2Q_JYKiu0t3N0kd1-g9QR0iHoqxCkgQcF1QBV0aSDm20vffcKypESjDDhx8G05KO1I3hCq11JDSx4YgLjELLZroKVW1wk0Nzbi_b2XSec-qpe0WCKPiBGdG5vstPsWHniDSvf_Qxl0tbvHpTxCDiUIcYDWlf7grB6wax70pR5jNgBor2Acz6lE1LLndm2aaOiiCwZvrCfDqa4", // Dark cyber hacker Alex
    "https://lh3.googleusercontent.com/aida-public/AB6AXuApgUQDhQhuLCf2kvIUsuHe2sqWNd04Q_MZg9yZ44x8bb8Mrp84BzDDhWi8sGrunmv6BUq2AYVDvjDczHC-_6_ql0iC_yD1O4OBL3nRrDXr6G6x-_1a6nKBTjg0zuS5DrZEa-2OPJfxTjnLX1HjRcLAigdTpYYztS-ErInMJD63BX2C3xwH1jhMDo_n8Zq6M0kShMRhGnC9NI51oDa-RLCPEpC5V8qCAVqo1h8APTbuKLtpq52u0216tJcD3o6ZNawrLwvJ9ytJ7uM", // Cyber specs guy Marcus
    "https://lh3.googleusercontent.com/aida-public/AB6AXuCwlEMScH-Nghd03tTo3VFRrwanSdomJrl6sM43zm18pKsIwjQqUL1DiV8-nEbLeS7-emgD--sPCfP0QX8gKhahB7_6DThn8wXgn4FQuSYRbfJbtjKkNoOtHMv58v96H-zs7R9ZitcwDvJsG3lQeHUOYe66MOVCoNOALvbxuEcMpBnZNxrqZHp5fF8Uz2O3lJykzvKXq5Tvsh3MeVE70aXciG9lgkVboRu0MkIAZszaQRy3mzzdYbYn3kFiUoSgoK_FClrGp0e9ASw"  // Cool cyberpunk tech girl Sarah
  ];

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    playSound("correct");
    onUpdateName(nameInput.trim());
    setIsEditing(false);
  };

  const handleReset = () => {
    playSound("incorrect");
    if (confirm("Are you sure you want to reset all quiz progress, rankings, level, and XP? This action is permanent!")) {
      onResetProgress();
    }
  };

  // Static creative achievements for cyberpunk progression
  const achievements = [
    { id: "a1", name: "Cyber Initiate", desc: "Unlock Level 10 and join the system grid", unlocked: userStats.level >= 10, icon: "vpn_key" },
    { id: "a2", name: "Streak Spark", desc: "Establish a 3+ day active streak", unlocked: userStats.streak >= 3, icon: "local_fire_department" },
    { id: "a3", name: "Milestone Master", desc: "Reach 2,000+ total earned points", unlocked: userStats.xp >= 2000, icon: "military_tech" },
    { id: "a4", name: "Absolute Genius", desc: "Gain total score accuracy limits over 90%", unlocked: userStats.xp >= 3000, icon: "psychology_alt" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      
      {/* Left Column: Interactive Avatar & Name customization Card */}
      <div className="md:col-span-4 flex flex-col gap-6">
        <div className="glass-panel rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl"></div>

          {/* User profile image */}
          <div className="relative mb-4 group cursor-pointer border-2 border-primary/20 hover:border-primary rounded-full p-1.5 transition-all">
            <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border bg-surface-bright border-white/5 shadow-lg relative">
              <img src={userStats.avatar} alt="User Avatar" className="w-full h-full object-cover" />
            </div>
            <span className="absolute bottom-2 right-2 bg-primary text-on-primary rounded-md p-1 font-label-bold text-[9px] uppercase tracking-wider font-bold">
              LVL {userStats.level}
            </span>
          </div>

          {/* Name Display or Form */}
          {isEditing ? (
            <form onSubmit={handleSaveName} className="w-full flex flex-col gap-3">
              <input
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                maxLength={20}
                placeholder="Enter new name"
                className="w-full bg-surface-dim border border-white/10 px-3 py-2 rounded-xl text-center text-sm font-semibold text-on-surface focus:outline-none focus:border-primary/50"
              />
              <div className="flex gap-2">
                <button
                  type="submit"
                  className="flex-1 py-1.5 bg-primary hover:bg-primary-container text-on-primary text-xs font-label-bold rounded-lg cursor-pointer transition-colors"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-1.5 bg-surface-container-high hover:bg-surface-container-highest text-on-surface-variant text-xs font-label-bold rounded-lg cursor-pointer transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="w-full">
              <h3 className="font-display-lg text-xl md:text-2xl font-bold text-on-surface leading-tight mb-1">
                {userStats.name}
              </h3>
              <p className="font-body-sm text-xs text-on-surface-variant font-medium mb-4">
                Global Ranking #{userStats.rank}
              </p>
              
              <button
                onClick={() => {
                  playSound("click");
                  setIsEditing(true);
                }}
                className="px-4 py-1.5 border border-primary/20 hover:border-primary text-primary hover:text-on-primary hover:bg-primary/5 text-xs font-label-bold rounded-xl transition-colors cursor-pointer"
              >
                Modify Identity
              </button>
            </div>
          )}

          {/* Choose Avatar presets */}
          <div className="w-full mt-6 pt-6 border-t border-white/5">
            <h4 className="font-label-bold text-[10px] text-on-surface-variant uppercase tracking-wider mb-3 text-left font-medium">
              Choose Persona Avatar
            </h4>
            
            <div className="flex gap-4 justify-start">
              {avatarPresets.map((av, idx) => {
                const isSelected = userStats.avatar === av;
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      playSound("click");
                      onSelectAvatar(av);
                    }}
                    className={`w-11 h-11 rounded-full overflow-hidden border-2 transition-all p-0.5 hover:scale-105 hover:cursor-pointer ${
                      isSelected ? "border-primary ring-2 ring-primary/20" : "border-white/5 opacity-60"
                    }`}
                  >
                    <img src={av} alt={`Avatar Preset ${idx}`} className="w-full h-full object-cover rounded-full" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Danger zone / System Reset Option */}
        <div className="glass-panel rounded-2xl p-5 border-dashed border-error/20 bg-error-container/5">
          <h4 className="font-label-bold text-[10px] text-error uppercase tracking-wider mb-2 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-error" />
            System Danger Zone
          </h4>
          <p className="font-body-sm text-[11px] text-on-surface-variant leading-relaxed mb-4">
            Reset complete local cache and clear profile scores. Cleared items cannot be un-deleted.
          </p>
          <button
            onClick={handleReset}
            className="w-full py-2 bg-error-container/10 hover:bg-error text-error hover:text-on-error font-label-bold text-xs rounded-xl border border-error/20 cursor-pointer transition-all"
          >
            Reset Progress
          </button>
        </div>
      </div>

      {/* Right Column: Profile details and Trophy achievements */}
      <div className="md:col-span-8 flex flex-col gap-6">
        
        {/* Achievements / Progression Badges Grid */}
        <section className="glass-panel rounded-2xl p-6">
          <h3 className="font-title-lg text-base md:text-lg text-on-surface font-semibold mb-1 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-tertiary" />
            Achievements & Badges
          </h3>
          <p className="font-body-sm text-xs text-on-surface-variant font-medium mb-6">
            Gamified master rewards obtained under playing and earning XP.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {achievements.map((ach) => (
              <div
                key={ach.id}
                className={`flex gap-4 p-4 rounded-xl border transition-all ${
                  ach.unlocked
                    ? "bg-surface-container border-secondary/20 shadow-[0_0_12px_rgba(0,255,204,0.05)]"
                    : "bg-surface/30 opacity-40 border-white/5"
                }`}
              >
                <div className={`w-11 h-11 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  ach.unlocked 
                    ? "bg-secondary-container/20 text-secondary" 
                    : "bg-surface-container text-on-surface-variant"
                }`}>
                  <span className="material-symbols-outlined" style={{ fontSize: "24px" }}>
                    {ach.icon}
                  </span>
                </div>
                <div>
                  <h4 className={`font-semibold text-sm ${
                    ach.unlocked ? "text-on-surface" : "text-on-surface-variant"
                  }`}>
                    {ach.name}
                  </h4>
                  <p className="font-body-sm text-[11px] text-on-surface-variant mt-0.5 leading-snug">
                    {ach.desc}
                  </p>
                  {ach.unlocked && (
                    <span className="text-[9px] font-semibold text-secondary mt-1 bg-secondary-container/10 border border-secondary/20 px-1.5 py-0.5 rounded inline-block font-mono">
                      UNLOCKED
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Dynamic Activity Streak Calendar Module Mockup */}
        <section className="glass-panel rounded-2xl p-6">
          <h3 className="font-title-lg text-base md:text-lg text-on-surface font-semibold mb-1 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-primary" />
            Daily System Starch Calendar
          </h3>
          <p className="font-body-sm text-xs text-on-surface-variant font-medium mb-4">
            You have triggered active streak alignments for {userStats.streak} days running. Perfect consistency!
          </p>
          
          <div className="p-4 bg-surface rounded-xl border border-white/5 grid grid-cols-7 gap-2.5 text-center">
            {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
              <div key={day} className="font-label-bold text-[9px] text-on-surface-variant uppercase tracking-wider font-bold">
                {day}
              </div>
            ))}
            
            {/* mock days (filled calendar with highlight for matching 3-day count) */}
            {Array.from({ length: 14 }).map((_, idx) => {
              // Highlight final 3 days corresponding to user streak
              const isToday = idx === 13;
              const isPastStreak = idx >= 11;
              
              let styleCls = "bg-surface-container text-on-surface-variant";
              if (isToday) styleCls = "bg-primary text-on-primary ring-2 ring-primary/20 active-glow font-bold";
              else if (isPastStreak) styleCls = "bg-secondary/20 text-secondary border border-secondary/30 font-bold";
              
              return (
                <div 
                  key={idx} 
                  className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono font-medium ${styleCls}`}
                >
                  {10 + idx}
                </div>
              );
            })}
          </div>
        </section>

      </div>
    </div>
  );
}
