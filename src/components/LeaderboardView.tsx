import { useState } from "react";
import { LeaderboardPlayer } from "../types";
import { Trophy, Award, Search, Sparkles, Star } from "lucide-react";
import { playSound } from "../utils/audio";

interface LeaderboardViewProps {
  leaderboard: LeaderboardPlayer[];
}

export default function LeaderboardView({ leaderboard }: LeaderboardViewProps) {
  const [filterType, setFilterType] = useState<"all" | "weekly" | "science">("all");

  const podium1 = leaderboard.find((p) => p.rank === 1);
  const podium2 = leaderboard.find((p) => p.rank === 2);
  const podium3 = leaderboard.find((p) => p.rank === 3);

  // Sorting based on fake scenario just to make them visual
  const remainingPlayers = leaderboard.filter((p) => p.rank > 3);

  return (
    <div className="flex flex-col gap-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="font-display-lg text-2xl md:text-3xl font-extrabold text-on-surface">
            Global Rankings
          </h2>
          <p className="font-body-sm text-xs text-on-surface-variant font-medium mt-1">
            Track user standings across the global community and check your rank.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="bg-surface-container border border-white/5 p-1 rounded-xl flex gap-1 w-full md:w-auto">
          {(["all", "weekly", "science"] as const).map((type) => (
            <button
              key={type}
              onClick={() => {
                playSound("click");
                setFilterType(type);
              }}
              className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-xs font-label-bold uppercase tracking-wider cursor-pointer transition-all ${
                filterType === type
                  ? "bg-primary text-on-primary font-bold shadow-[0_0_10px_rgba(255,45,120,0.2)]"
                  : "text-on-surface-variant hover:bg-surface-container-highest"
              }`}
            >
              {type === "all" ? "All Time" : type === "weekly" ? "Weekly" : "Science"}
            </button>
          ))}
        </div>
      </header>

      {/* Elegant Visual 3D Podium for Top 3 */}
      <div className="grid grid-cols-3 gap-3 md:gap-6 max-w-2xl mx-auto w-full pt-6 md:pt-10 mb-2">
        
        {/* Silver Rank 2 */}
        {podium2 && (
          <div className="flex flex-col items-center justify-end">
            <div className="relative group flex flex-col items-center mb-3">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-secondary/50 bg-surface ring-4 ring-secondary/10 overflow-hidden flex-shrink-0 flex items-center justify-center">
                {podium2.avatar ? (
                  <img src={podium2.avatar} alt={podium2.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="font-bold text-lg text-secondary font-display">{podium2.initials}</div>
                )}
              </div>
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-secondary text-on-secondary font-label-bold text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                2
              </span>
            </div>
            
            <p className="font-medium text-xs md:text-sm text-on-surface text-center truncate w-full px-1">{podium2.name}</p>
            <p className="font-label text-[10px] text-secondary font-bold font-mono">{(podium2.xp / 1000).toFixed(1)}k XP</p>
            
            <div className="w-full bg-gradient-to-t from-surface-container to-surface mt-3 h-16 md:h-24 rounded-t-xl border border-white/5 flex items-center justify-center">
              <span className="text-secondary font-display text-2xl md:text-3xl font-extrabold opacity-60">II</span>
            </div>
          </div>
        )}

        {/* Gold Rank 1 - Centered and taller */}
        {podium1 && (
          <div className="flex flex-col items-center justify-end relative -top-4 md:-top-6">
            <div className="relative group flex flex-col items-center mb-3 scale-110">
              <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-3 border-primary/50 bg-surface ring-4 ring-primary/25 overflow-hidden flex-shrink-0 flex items-center justify-center active-glow">
                {podium1.avatar ? (
                  <img src={podium1.avatar} alt={podium1.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="font-bold text-xl text-primary font-display">{podium1.initials}</div>
                )}
              </div>
              <span className="absolute -top-2.5 left-1/2 -translate-x-1/2 bg-primary text-on-primary font-label-bold text-[10px] px-2 py-0.5 rounded-full font-bold animate-pulse">
                1
              </span>
            </div>
            
            <p className="font-medium text-sm md:text-base text-on-surface font-bold text-center truncate w-full px-1">{podium1.name}</p>
            <p className="font-label text-xs text-primary font-bold font-mono">{(podium1.xp / 1000).toFixed(1)}k XP</p>
            
            <div className="w-full bg-gradient-to-t from-primary/10 to-surface-container mt-3 h-24 md:h-32 rounded-t-xl border border-primary/20 flex items-center justify-center">
              <Trophy className="w-6 h-6 md:w-8 md:h-8 text-primary animate-pulse" />
            </div>
          </div>
        )}

        {/* Bronze Rank 3 */}
        {podium3 && (
          <div className="flex flex-col items-center justify-end">
            <div className="relative group flex flex-col items-center mb-3">
              <div className="w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-tertiary-container bg-surface ring-4 ring-tertiary/5 overflow-hidden flex-shrink-0 flex items-center justify-center">
                {podium3.avatar ? (
                  <img src={podium3.avatar} alt={podium3.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="font-bold text-lg text-tertiary-container font-display">{podium3.initials}</div>
                )}
              </div>
              <span className="absolute -top-2 left-1/2 -translate-x-1/2 bg-tertiary text-on-tertiary font-label-bold text-[9px] px-1.5 py-0.5 rounded-full font-bold">
                3
              </span>
            </div>
            
            <p className="font-medium text-xs md:text-sm text-on-surface text-center truncate w-full px-1">{podium3.name}</p>
            <p className="font-label text-[10px] text-tertiary font-bold font-mono">{(podium3.xp / 1000).toFixed(1)}k XP</p>
            
            <div className="w-full bg-gradient-to-t from-surface-container to-surface mt-3 h-12 md:h-20 rounded-t-xl border border-white/5 flex items-center justify-center">
              <span className="text-tertiary-container font-display text-2xl md:text-3xl font-extrabold opacity-60">III</span>
            </div>
          </div>
        )}

      </div>

      {/* Main Leaderboard Table List cards */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-white/5">
        <div className="p-4 bg-surface/40 border-b border-white/5 hidden md:grid grid-cols-12 font-label-bold text-[10px] text-on-surface-variant uppercase tracking-wider font-semibold">
          <div className="col-span-2">Rank</div>
          <div className="col-span-6">User</div>
          <div className="col-span-2 text-center">Level</div>
          <div className="col-span-2 text-right">Points</div>
        </div>

        <ul className="flex flex-col">
          {remainingPlayers.map((player) => {
            return (
              <li
                key={player.rank}
                className={`p-4 hover:bg-surface-container-high transition-all border-b border-white/5 last:border-0 grid grid-cols-12 items-center ${
                  player.isCurrentUser ? "bg-primary-container/10 border-l-2 border-l-primary" : ""
                }`}
              >
                {/* Rank Column */}
                <div className="col-span-3 md:col-span-2 flex items-center gap-1.5 font-label-bold text-sm text-on-surface-variant font-bold">
                  {player.rank === 4 ? (
                    <Award className="w-4 h-4 text-on-surface-variant" />
                  ) : (
                    <span className="w-4" />
                  )}
                  {player.rank}
                </div>

                {/* User Info Column */}
                <div className="col-span-6 md:col-span-6 flex items-center gap-3">
                  {player.avatar ? (
                    <div className="w-9 h-9 rounded-full bg-surface border border-white/10 overflow-hidden flex-shrink-0">
                      <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                    </div>
                  ) : (
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold font-display text-xs flex-shrink-0 ${player.colorClass ?? "bg-surface-variant text-on-surface-variant"}`}>
                      {player.initials}
                    </div>
                  )}
                  <span className={`font-semibold text-sm truncate ${player.isCurrentUser ? "text-primary font-bold" : "text-on-surface"}`}>
                    {player.name}
                    {player.isCurrentUser && <span className="text-[10px] text-primary/80 font-normal ml-1 border border-primary/20 px-1.5 py-0.5 rounded">You</span>}
                  </span>
                </div>

                {/* Level Column */}
                <div className="col-span-1 md:col-span-2 text-center font-bold text-xs text-on-surface-variant">
                  Lvl {player.level}
                </div>

                {/* Total Points XP Column */}
                <div className="col-span-2 md:col-span-2 text-right font-label-bold text-xs md:text-sm text-on-surface font-semibold">
                  {player.xp.toLocaleString()} <span className="text-[10px] font-normal text-on-surface-variant">XP</span>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

    </div>
  );
}
