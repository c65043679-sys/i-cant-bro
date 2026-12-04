import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Anchor,
  Compass,
  Clock,
  Trophy,
  RotateCcw,
  ArrowRight,
  SkipForward,
  Check,
  X,
  Users,
  Infinity as InfinityIcon,
  EyeOff,
  Eye,
  Award,
  Waves,
  Sparkles,
} from 'lucide-react';
import {
  KRILLION_MODES,
  KRILLION_TIERS,
  KrillionModeConfig,
  KrillionModeId,
  KrillionPrompt,
  KrillionTierPoints,
  matchKrillionAnswer,
  normalizeText,
  shufflePrompts,
} from '../data/krillionData';
import { soundManager } from '../utils/soundEffects';
import { useSettings } from './SettingsContext';
import { useAchievements } from './AchievementsContext';

type GameState = 'TITLE_MENU' | 'PLAYING' | 'ROUND_REVEAL' | 'GAME_OVER';
type PlayFormat = 'standard' | 'endless' | 'relaxed' | 'duel';
type SelectedMode = KrillionModeId | 'all-mix';

interface RoundOutcome {
  prompt: KrillionPrompt;
  player1Input: string;
  player1Matched: boolean;
  player1Canonical?: string;
  player1Tier?: KrillionTierPoints;
  player1Points: number;
  player1AutoCorrected?: boolean;
  player2Input?: string;
  player2Matched?: boolean;
  player2Canonical?: string;
  player2Tier?: KrillionTierPoints;
  player2Points?: number;
  player2AutoCorrected?: boolean;
}

const HIGHSCORE_STORAGE_KEY = 'nexus_krillion_highscores_v1';
const RECENT_PROMPTS_STORAGE_KEY = 'nexus_krillion_recent_prompts_v1';
const STANDARD_ROUNDS = 7;
const ROUND_TIME_SECONDS = 25;

const TIER_ORDER: KrillionTierPoints[] = [10, 15, 30, 60, 85, 100];

const TIER_SHAFT_PERCENT: Record<KrillionTierPoints, number> = {
  10: 17,
  15: 29,
  30: 44,
  60: 62,
  85: 78,
  100: 91,
};

const ALL_MIX_MODE: KrillionModeConfig = {
  id: 'classic',
  title: 'All-Mix Mega Deck',
  subtitle: 'Every Mode Shuffled Together',
  description: 'A chaotic mashup drawing prompts from Classic Krillion, Minecraft, Fortnite, Roblox, FNAF & Horror, and Gaming Legends.',
  accent: '#a855f7',
  badgeText: 'All-Mix',
  prompts: KRILLION_MODES.flatMap((m) => m.prompts),
};

const FORMAT_OPTIONS: { id: PlayFormat; label: string; detail: string; icon: React.ReactNode }[] = [
  { id: 'standard', label: '7-Round Dive', detail: '25s timer · Max 7,000m', icon: <Anchor className="w-4 h-4" /> },
  { id: 'endless', label: 'Endless Abyss', detail: 'Keep diving until a miss', icon: <InfinityIcon className="w-4 h-4" /> },
  { id: 'relaxed', label: 'Chill Practice', detail: '7 prompts · No timer', icon: <Compass className="w-4 h-4" /> },
  { id: 'duel', label: '1v1 Local Duel', detail: '2 divers · Same screen', icon: <Users className="w-4 h-4" /> },
];

interface BubbleSpec {
  id: number;
  leftPct: number;
  sizePx: number;
  duration: number;
  delay: number;
  driftX: number;
  opacity: number;
}

const AMBIENT_BUBBLES: BubbleSpec[] = [
  { id: 1, leftPct: 6, sizePx: 6, duration: 7.5, delay: 0.2, driftX: 10, opacity: 0.32 },
  { id: 2, leftPct: 14, sizePx: 10, duration: 9.2, delay: 1.5, driftX: -12, opacity: 0.24 },
  { id: 3, leftPct: 22, sizePx: 5, duration: 6.4, delay: 3.1, driftX: 8, opacity: 0.36 },
  { id: 4, leftPct: 31, sizePx: 12, duration: 10.5, delay: 0.7, driftX: -14, opacity: 0.18 },
  { id: 5, leftPct: 41, sizePx: 7, duration: 8.1, delay: 2.3, driftX: 12, opacity: 0.28 },
  { id: 6, leftPct: 53, sizePx: 9, duration: 7.9, delay: 4.0, driftX: -9, opacity: 0.25 },
  { id: 7, leftPct: 64, sizePx: 6, duration: 6.8, delay: 1.1, driftX: 11, opacity: 0.34 },
  { id: 8, leftPct: 73, sizePx: 13, duration: 11.2, delay: 2.8, driftX: -15, opacity: 0.16 },
  { id: 9, leftPct: 82, sizePx: 7, duration: 8.6, delay: 0.4, driftX: 9, opacity: 0.3 },
  { id: 10, leftPct: 91, sizePx: 10, duration: 9.4, delay: 3.6, driftX: -11, opacity: 0.24 },
  { id: 11, leftPct: 18, sizePx: 4, duration: 5.9, delay: 4.7, driftX: 7, opacity: 0.38 },
  { id: 12, leftPct: 58, sizePx: 5, duration: 6.5, delay: 5.2, driftX: -8, opacity: 0.32 },
  { id: 13, leftPct: 87, sizePx: 8, duration: 8.3, delay: 1.9, driftX: 10, opacity: 0.26 },
  { id: 14, leftPct: 36, sizePx: 5, duration: 7.0, delay: 4.1, driftX: -7, opacity: 0.3 },
];

const BURST_BUBBLES: BubbleSpec[] = Array.from({ length: 16 }, (_, idx) => ({
  id: 100 + idx,
  leftPct: 8 + ((idx * 19) % 84),
  sizePx: 5 + (idx % 4) * 3,
  duration: 1.4 + (idx % 5) * 0.22,
  delay: (idx % 6) * 0.07,
  driftX: idx % 2 === 0 ? 14 : -14,
  opacity: 0.45 - (idx % 3) * 0.08,
}));

function getDiveRank(avgPoints: number): { title: string; color: string; summary: string } {
  if (avgPoints >= 85) {
    return {
      title: 'Abyssal Legend',
      color: 'text-amber-300',
      summary: 'Master of the trench floor. Almost nobody thinks this deep.',
    };
  }
  if (avgPoints >= 65) {
    return {
      title: 'Deep Cut Diver',
      color: 'text-purple-300',
      summary: 'Sharp obscure knowledge that easily beats the crowd.',
    };
  }
  if (avgPoints >= 45) {
    return {
      title: 'Twilight Navigator',
      color: 'text-indigo-300',
      summary: 'Strong instinct for clever answers below the sunlit surface.',
    };
  }
  if (avgPoints >= 25) {
    return {
      title: 'Reef Explorer',
      color: 'text-teal-300',
      summary: 'Solid correct picks, with plenty of deeper gems waiting.',
    };
  }
  return {
    title: 'Surface Skimmer',
    color: 'text-sky-300',
    summary: 'Safe top-level answers—try digging for rarer picks next dive.',
  };
}

function getOceanZoneLabel(depthMeters: number): { name: string; colorClass: string } {
  if (depthMeters >= 4500) return { name: 'Hadal Trench', colorClass: 'text-amber-300' };
  if (depthMeters >= 2500) return { name: 'Abyssal Zone', colorClass: 'text-purple-300' };
  if (depthMeters >= 1200) return { name: 'Twilight Zone', colorClass: 'text-indigo-300' };
  if (depthMeters >= 400) return { name: 'Coral Reef', colorClass: 'text-teal-300' };
  return { name: 'Sunlit Surface', colorClass: 'text-sky-300' };
}

function getOceanBackdropGradient(depthMeters: number, roundDepth: number, modeAccent: string): string {
  const effective = Math.max(depthMeters, roundDepth * 3.5);
  if (effective >= 3200 || roundDepth >= 950) {
    return `radial-gradient(ellipse at 50% -10%, rgba(56, 189, 248, 0.14) 0%, transparent 45%), radial-gradient(circle at 50% 85%, ${modeAccent}24 0%, transparent 55%), linear-gradient(180deg, #061224 0%, #050a1e 48%, #02030c 100%)`;
  }
  if (effective >= 1600 || roundDepth >= 600) {
    return `radial-gradient(ellipse at 50% -10%, rgba(99, 102, 241, 0.22) 0%, transparent 50%), radial-gradient(circle at 50% 90%, ${modeAccent}20 0%, transparent 55%), linear-gradient(180deg, #0a2342 0%, #081534 50%, #030716 100%)`;
  }
  if (effective >= 500 || roundDepth >= 300) {
    return `radial-gradient(ellipse at 50% -5%, rgba(45, 212, 191, 0.24) 0%, transparent 50%), radial-gradient(circle at 50% 90%, ${modeAccent}22 0%, transparent 55%), linear-gradient(180deg, #0b3954 0%, #06213e 52%, #020b1c 100%)`;
  }
  return `radial-gradient(ellipse at 50% -8%, rgba(56, 189, 248, 0.34) 0%, transparent 52%), radial-gradient(circle at 50% 95%, ${modeAccent}24 0%, transparent 55%), linear-gradient(180deg, #0c4a6e 0%, #072745 50%, #020b1d 100%)`;
}

const ModeEmblem: React.FC<{ mode: SelectedMode; className?: string }> = ({ mode, className = 'w-5 h-5' }) => {
  switch (mode) {
    case 'classic':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 3V5.5M12 18.5V21M3 12H5.5M18.5 12H21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M14.8 9.2L13.1 13.1L9.2 14.8L10.9 10.9L14.8 9.2Z" fill="currentColor" />
        </svg>
      );
    case 'minecraft':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" stroke="currentColor" strokeWidth="1.8" />
          <rect x="6.5" y="7" width="3.5" height="3.5" fill="currentColor" />
          <rect x="14" y="7" width="3.5" height="3.5" fill="currentColor" />
          <path d="M10 11.5H14V14H15.8V18H13.6V15.6H10.4V18H8.2V14H10V11.5Z" fill="currentColor" />
        </svg>
      );
    case 'fortnite':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M12 2.5V6.5M12 17.5V21.5M2.5 12H6.5M17.5 12H21.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="12" cy="12" r="2.2" fill="currentColor" />
        </svg>
      );
    case 'roblox':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <g transform="rotate(-14 12 12)">
            <rect x="4.5" y="4.5" width="15" height="15" rx="2" stroke="currentColor" strokeWidth="2.2" />
            <rect x="10" y="10" width="4" height="4" fill="currentColor" />
          </g>
        </svg>
      );
    case 'fnaf':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="2.5" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="9" cy="12" r="2.1" fill="currentColor" />
          <circle cx="15" cy="12" r="2.1" fill="currentColor" />
          <path d="M6.5 8H9M15 8H17.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    case 'gaming':
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <rect x="2.5" y="6.5" width="19" height="11" rx="5.5" stroke="currentColor" strokeWidth="1.8" />
          <path d="M8.5 9.5V14.5M6 12H11" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="15.5" cy="10.7" r="1.1" fill="currentColor" />
          <circle cx="17.7" cy="13.1" r="1.1" fill="currentColor" />
        </svg>
      );
    case 'all-mix':
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
          <path d="M12 3L20.5 7.5L12 12L3.5 7.5L12 3Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M3.5 12L12 16.5L20.5 12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M3.5 16.5L12 21L20.5 16.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
  }
};

const SubmarineSvg: React.FC<{ tint?: string; glowColor?: string; mirror?: boolean }> = ({
  tint = '#38bdf8',
  glowColor = 'rgba(56, 189, 248, 0.35)',
  mirror = false,
}) => (
  <svg
    viewBox="0 0 72 40"
    className="w-14 h-8 drop-shadow-lg"
    style={{ transform: mirror ? 'scaleX(-1)' : undefined }}
    aria-hidden="true"
  >
    {/* Headlight beam cone */}
    <path d="M58 17 L72 9 L72 31 L58 23 Z" fill={glowColor} />
    {/* Conning tower / Periscope */}
    <path d="M31 11 V5 H37" stroke="#e2e8f0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <rect x="26" y="10" width="14" height="6" rx="2.5" fill={tint} stroke="#0f172a" strokeWidth="1.4" />
    {/* Rear fins & Propeller */}
    <path d="M8 14 L15 17 V23 L8 26 Z" fill={tint} opacity="0.85" />
    <rect x="4" y="15" width="3" height="10" rx="1.5" fill="#fbbf24" />
    {/* Main Hull */}
    <rect x="13" y="14" width="46" height="16" rx="8" fill={tint} stroke="#0f172a" strokeWidth="1.5" />
    {/* Hull Stripe */}
    <rect x="17" y="21" width="38" height="2.5" rx="1.25" fill="#0f172a" opacity="0.28" />
    {/* Portholes */}
    <circle cx="28" cy="20" r="3" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.2" />
    <circle cx="38" cy="20" r="3" fill="#0f172a" stroke="#e2e8f0" strokeWidth="1.2" />
    <circle cx="48" cy="20" r="3.4" fill="#fef08a" stroke="#e2e8f0" strokeWidth="1.2" />
  </svg>
);

const AnimatedNumber: React.FC<{ value: number; durationMs?: number; suffix?: string }> = ({
  value,
  durationMs = 850,
  suffix = '',
}) => {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (value <= 0) {
      setDisplay(0);
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(value * eased));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [value, durationMs]);

  return (
    <span className="tabular-nums">
      {display.toLocaleString()}
      {suffix}
    </span>
  );
};

interface DiveDepthShaftProps {
  gameState: GameState;
  revealKey: number;
  p1Tier?: KrillionTierPoints;
  p2Tier?: KrillionTierPoints;
  isDuel: boolean;
  animationsEnabled: boolean;
}

const DiveDepthShaft: React.FC<DiveDepthShaftProps> = ({
  gameState,
  revealKey,
  p1Tier,
  p2Tier,
  isDuel,
  animationsEnabled,
}) => {
  const isReveal = gameState === 'ROUND_REVEAL';
  const p1TargetPct = isReveal ? (p1Tier ? TIER_SHAFT_PERCENT[p1Tier] : 7) : 7;
  const p2TargetPct = isReveal ? (p2Tier ? TIER_SHAFT_PERCENT[p2Tier] : 7) : 7;

  const p1Tint = p1Tier ? KRILLION_TIERS[p1Tier].color : '#38bdf8';
  const p2Tint = p2Tier ? KRILLION_TIERS[p2Tier].color : '#fbbf24';

  const activeMeters = isReveal ? (p1Tier ? KRILLION_TIERS[p1Tier].depthMeters : 0) : 0;

  return (
    <div className="bg-slate-950/75 border border-white/15 rounded-2xl p-4 flex flex-col justify-between h-full min-h-[360px] lg:min-h-[430px] relative overflow-hidden backdrop-blur-md">
      {/* Header */}
      <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10 relative z-10">
        <div className="flex items-center gap-2">
          <Waves className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
            Depth Gauge
          </span>
        </div>
        <div className="text-xs font-bold tabular-nums text-sky-300">
          {isReveal ? (
            p1Tier ? (
              <AnimatedNumber value={activeMeters} durationMs={950} suffix="m" />
            ) : (
              <span>Surfaced · 0m</span>
            )
          ) : (
            <span className="text-slate-400">0m · Ready</span>
          )}
        </div>
      </div>

      {/* Vertical Water Column */}
      <div
        className="relative flex-1 my-3 rounded-xl overflow-hidden border border-white/10"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,165,233,0.22) 0%, rgba(20,184,166,0.16) 28%, rgba(79,70,229,0.22) 60%, rgba(15,23,42,0.88) 100%)',
        }}
      >
        {/* Top surface waterline */}
        <div className="absolute inset-x-0 top-[7%] h-px bg-sky-300/50" />
        <div className="absolute right-2.5 top-[2%] text-[10px] font-semibold text-sky-200/80 tabular-nums">
          0m Surface
        </div>

        {/* Depth tier markers */}
        {TIER_ORDER.map((pts) => {
          const info = KRILLION_TIERS[pts];
          const topPct = TIER_SHAFT_PERCENT[pts];
          const isMatchedBand = isReveal && (p1Tier === pts || (isDuel && p2Tier === pts));
          return (
            <div
              key={pts}
              className="absolute inset-x-0 flex items-center justify-between px-2.5 pointer-events-none transition-opacity duration-300"
              style={{ top: `${topPct}%`, transform: 'translateY(-50%)' }}
            >
              <div className="flex items-center gap-2 flex-1">
                <div
                  className={`h-px flex-1 transition-all duration-300 ${
                    isMatchedBand ? 'opacity-100' : 'opacity-25'
                  }`}
                  style={{ backgroundColor: info.color }}
                />
              </div>
              <div
                className={`ml-2 px-1.5 py-0.5 rounded text-[10px] font-bold tabular-nums transition-all duration-300 ${
                  isMatchedBand ? 'scale-105 bg-slate-950/90 border border-white/25 shadow-lg' : 'opacity-75'
                }`}
                style={{ color: info.color }}
              >
                {info.depthMeters}m · {info.name}
              </div>
            </div>
          );
        })}

        {/* Animated Rising Trail Bubbles during Dive Reveal */}
        {isReveal && animationsEnabled && p1Tier && (
          <div key={`trail-${revealKey}`} className="absolute inset-0 pointer-events-none">
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <motion.div
                key={i}
                initial={{ top: '12%', opacity: 0.75, scale: 0.6 }}
                animate={{
                  top: `${Math.max(5, p1TargetPct - 18 - i * 6)}%`,
                  opacity: 0,
                  scale: 1.25,
                }}
                transition={{
                  duration: 0.9 + i * 0.12,
                  delay: i * 0.08,
                  ease: 'easeOut',
                }}
                className="absolute rounded-full border border-sky-200/70 bg-sky-200/20"
                style={{
                  left: `${18 + (i % 3) * 8}%`,
                  width: `${6 + (i % 3) * 3}px`,
                  height: `${6 + (i % 3) * 3}px`,
                }}
              />
            ))}
          </div>
        )}

        {/* Player 1 Submarine */}
        <motion.div
          key={`sub-p1-${gameState}-${revealKey}`}
          initial={{
            top: isReveal ? '7%' : `${p1TargetPct}%`,
            rotate: 0,
            x: 0,
          }}
          animate={
            isReveal
              ? p1Tier
                ? {
                    top: `${p1TargetPct}%`,
                    rotate: [8, 12, 0],
                    x: 0,
                  }
                : {
                    top: '7%',
                    x: animationsEnabled ? [0, -6, 6, -4, 4, 0] : 0,
                    rotate: 0,
                  }
              : animationsEnabled
              ? {
                  top: ['6.5%', '8.5%', '6.5%'],
                  rotate: [0, 1.5, 0],
                  x: 0,
                }
              : { top: '7%', rotate: 0, x: 0 }
          }
          transition={
            isReveal
              ? {
                  duration: p1Tier ? 1.05 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }
              : {
                  duration: 3.2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
          className="absolute left-3 -translate-y-1/2 z-10 flex items-center gap-1.5"
        >
          <SubmarineSvg tint={p1Tint} glowColor={`${p1Tint}44`} />
          {isDuel && (
            <span className="text-[10px] font-black text-sky-200 bg-slate-950/80 px-1.5 py-0.5 rounded">
              P1
            </span>
          )}
        </motion.div>

        {/* Player 2 Submarine (Duel Mode Only) */}
        {isDuel && (
          <motion.div
            key={`sub-p2-${gameState}-${revealKey}`}
            initial={{
              top: isReveal ? '7%' : `${p2TargetPct}%`,
              rotate: 0,
            }}
            animate={
              isReveal
                ? {
                    top: `${p2TargetPct}%`,
                    rotate: p2Tier ? [8, 12, 0] : 0,
                  }
                : animationsEnabled
                ? {
                    top: ['8%', '6%', '8%'],
                    rotate: [0, -1.5, 0],
                  }
                : { top: '7%', rotate: 0 }
            }
            transition={
              isReveal
                ? {
                    duration: p2Tier ? 1.15 : 0.45,
                    ease: [0.22, 1, 0.36, 1],
                  }
                : {
                    duration: 3.5,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
            className="absolute left-20 -translate-y-1/2 z-10 flex items-center gap-1"
          >
            <SubmarineSvg tint={p2Tint} glowColor={`${p2Tint}44`} />
            <span className="text-[10px] font-black text-amber-200 bg-slate-950/80 px-1.5 py-0.5 rounded">
              P2
            </span>
          </motion.div>
        )}
      </div>

      {/* Footer note */}
      <div className="text-[11px] text-slate-400 flex items-center justify-between tabular-nums relative z-10">
        <span>Floor: 1,000m</span>
        <span>{isReveal && p1Tier ? KRILLION_TIERS[p1Tier].label : 'Rarer = Deeper'}</span>
      </div>
    </div>
  );
};

export const KrillionGame: React.FC = () => {
  const { settings } = useSettings();
  const { addGamePoints, unlockAchievement } = useAchievements();
  const soundEnabled = settings.uiSoundEffects;
  const animationsEnabled = settings.enableAnimations && !settings.lowGpuMode;

  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [selectedMode, setSelectedMode] = useState<SelectedMode>('minecraft');
  const [selectedFormat, setSelectedFormat] = useState<PlayFormat>('standard');
  const [hideDuelInput, setHideDuelInput] = useState<boolean>(true);

  const [deck, setDeck] = useState<KrillionPrompt[]>([]);
  const [roundIndex, setRoundIndex] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(ROUND_TIME_SECONDS);
  const [inputValue, setInputValue] = useState<string>('');
  const [duelTurn, setDuelTurn] = useState<1 | 2>(1);
  const [duelP1Pending, setDuelP1Pending] = useState<{
    input: string;
    matched: boolean;
    canonical?: string;
    tier?: KrillionTierPoints;
    points: number;
    autoCorrected?: boolean;
  } | null>(null);
  const [duelDuplicateWarning, setDuelDuplicateWarning] = useState<string>('');

  const [history, setHistory] = useState<RoundOutcome[]>([]);
  const [streak, setStreak] = useState<number>(0);
  const [bestStreak, setBestStreak] = useState<number>(0);
  const [awardedGp, setAwardedGp] = useState<number>(0);
  const [revealKey, setRevealKey] = useState<number>(0);

  const [highScores, setHighScores] = useState<Record<string, number>>(() => {
    try {
      const raw = localStorage.getItem(HIGHSCORE_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const recentByModeRef = useRef<Record<string, string[]>>((() => {
    try {
      const raw = sessionStorage.getItem(RECENT_PROMPTS_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  })());

  const inputRef = useRef<HTMLInputElement>(null);

  const activeModeConfig = useMemo<KrillionModeConfig>(() => {
    if (selectedMode === 'all-mix') return ALL_MIX_MODE;
    return KRILLION_MODES.find((m) => m.id === selectedMode) || KRILLION_MODES[0];
  }, [selectedMode]);

  const currentPrompt = deck[roundIndex] || null;

  const p1TotalScore = useMemo(
    () => history.reduce((sum, item) => sum + item.player1Points, 0),
    [history]
  );
  const p2TotalScore = useMemo(
    () => history.reduce((sum, item) => sum + (item.player2Points || 0), 0),
    [history]
  );

  const totalDepthMeters = p1TotalScore * 10;
  const currentScoreKey = `${selectedMode}:${selectedFormat}`;
  const personalBest = highScores[currentScoreKey] || 0;

  const latestOutcome = history[history.length - 1];
  const activeRevealDepth =
    gameState === 'ROUND_REVEAL' && latestOutcome?.player1Tier
      ? KRILLION_TIERS[latestOutcome.player1Tier].depthMeters
      : 0;

  const oceanZone = getOceanZoneLabel(totalDepthMeters);
  const backdropBackground = useMemo(
    () => getOceanBackdropGradient(gameState === 'TITLE_MENU' ? 0 : totalDepthMeters, activeRevealDepth, activeModeConfig.accent),
    [gameState, totalDepthMeters, activeRevealDepth, activeModeConfig.accent]
  );

  const markPromptsSeen = useCallback((modeKey: SelectedMode, ids: string[], deckSize: number) => {
    if (ids.length === 0) return;
    const maxHistory = Math.max(0, deckSize - STANDARD_ROUNDS);
    const prev = recentByModeRef.current[modeKey] || [];
    const merged = [...prev.filter((id) => !ids.includes(id)), ...ids];
    const trimmed = maxHistory > 0 ? merged.slice(-maxHistory) : [];
    recentByModeRef.current[modeKey] = trimmed;
    try {
      sessionStorage.setItem(RECENT_PROMPTS_STORAGE_KEY, JSON.stringify(recentByModeRef.current));
    } catch {}
  }, []);

  // Focus input automatically when entering PLAYING or switching duel turn
  useEffect(() => {
    if (gameState === 'PLAYING') {
      const t = setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
      return () => clearTimeout(t);
    }
  }, [gameState, roundIndex, duelTurn]);

  const playTierSound = useCallback(
    (tier?: KrillionTierPoints) => {
      if (!soundEnabled) return;
      if (!tier) {
        soundManager.playError(true);
        return;
      }
      if (tier === 100) {
        soundManager.playItemReveal('legendary', true);
      } else if (tier >= 60) {
        soundManager.playLevelUp(true);
      } else {
        soundManager.playColorSelect(true);
      }
    },
    [soundEnabled]
  );

  const finalizeDive = useCallback(
    (finalHistory: RoundOutcome[]) => {
      setGameState('GAME_OVER');
      const total = finalHistory.reduce((sum, r) => sum + r.player1Points, 0);

      setHighScores((prev) => {
        const currentBest = prev[currentScoreKey] || 0;
        if (total > currentBest) {
          const updated = { ...prev, [currentScoreKey]: total };
          try {
            localStorage.setItem(HIGHSCORE_STORAGE_KEY, JSON.stringify(updated));
          } catch {}
          return updated;
        }
        return prev;
      });

      if (total > 0) {
        const earned = Math.max(10, Math.round(total / 10));
        setAwardedGp(earned);
        try {
          addGamePoints(earned);
          unlockAchievement('first_blood');
        } catch {}
      } else {
        setAwardedGp(0);
      }

      if (soundEnabled) {
        soundManager.playLevelUp(true);
      }
    },
    [currentScoreKey, addGamePoints, unlockAchievement, soundEnabled]
  );

  const startDive = useCallback(
    (modeOverride?: SelectedMode, formatOverride?: PlayFormat) => {
      const m = modeOverride ?? selectedMode;
      const f = formatOverride ?? selectedFormat;
      const cfg =
        m === 'all-mix'
          ? ALL_MIX_MODE
          : KRILLION_MODES.find((item) => item.id === m) || KRILLION_MODES[0];

      const recentIds = recentByModeRef.current[m] || [];
      const shuffled = shufflePrompts(cfg.prompts, recentIds);
      const runDeck = f === 'endless' ? shuffled : shuffled.slice(0, Math.min(STANDARD_ROUNDS, shuffled.length));

      markPromptsSeen(
        m,
        runDeck.slice(0, STANDARD_ROUNDS).map((p) => p.id),
        cfg.prompts.length
      );

      setDeck(runDeck);
      setRoundIndex(0);
      setHistory([]);
      setStreak(0);
      setBestStreak(0);
      setAwardedGp(0);
      setInputValue('');
      setDuelTurn(1);
      setDuelP1Pending(null);
      setDuelDuplicateWarning('');
      setTimeLeft(ROUND_TIME_SECONDS);
      setRevealKey(0);
      setGameState('PLAYING');
      if (soundEnabled) soundManager.playClick(true);
    },
    [selectedMode, selectedFormat, soundEnabled, markPromptsSeen]
  );

  const handleResolveSingleOrDuelTurn = useCallback(
    (submittedText: string, timedOut: boolean = false) => {
      if (!currentPrompt || gameState !== 'PLAYING') return;

      const trimmed = submittedText.trim();
      const match = trimmed ? matchKrillionAnswer(currentPrompt, trimmed) : { matched: false };

      if (selectedFormat !== 'duel') {
        const points = match.matched && match.tierInfo ? match.tierInfo.points : 0;
        const outcome: RoundOutcome = {
          prompt: currentPrompt,
          player1Input: timedOut && !trimmed ? '(Timed Out)' : trimmed || '(Skipped)',
          player1Matched: match.matched,
          player1Canonical: match.entry?.answer,
          player1Tier: match.entry?.tier,
          player1Points: points,
          player1AutoCorrected: Boolean(match.autoCorrected),
        };

        setHistory((prev) => [...prev, outcome]);
        if (match.matched) {
          setStreak((prev) => {
            const next = prev + 1;
            setBestStreak((b) => Math.max(b, next));
            return next;
          });
        } else {
          setStreak(0);
        }

        playTierSound(match.entry?.tier);
        setInputValue('');
        setRevealKey((k) => k + 1);
        setGameState('ROUND_REVEAL');
        return;
      }

      // 1v1 Local Duel Mode
      if (duelTurn === 1) {
        const p1Points = match.matched && match.tierInfo ? match.tierInfo.points : 0;
        setDuelP1Pending({
          input: timedOut && !trimmed ? '(Timed Out)' : trimmed || '(Skipped)',
          matched: match.matched,
          canonical: match.entry?.answer,
          tier: match.entry?.tier,
          points: p1Points,
          autoCorrected: Boolean(match.autoCorrected),
        });
        setDuelTurn(2);
        setInputValue('');
        setDuelDuplicateWarning('');
        setTimeLeft(ROUND_TIME_SECONDS);
        if (soundEnabled) soundManager.playClick(true);
      } else {
        if (
          !timedOut &&
          trimmed &&
          match.matched &&
          duelP1Pending?.matched &&
          duelP1Pending.canonical &&
          normalizeText(match.entry?.answer || '') === normalizeText(duelP1Pending.canonical)
        ) {
          setDuelDuplicateWarning(`"${duelP1Pending.canonical}" was already claimed by Player 1! Pick a different answer.`);
          if (soundEnabled) soundManager.playError(true);
          return;
        }

        const p2Points = match.matched && match.tierInfo ? match.tierInfo.points : 0;
        const p1 = duelP1Pending || { input: '(Skipped)', matched: false, points: 0, autoCorrected: false };

        const outcome: RoundOutcome = {
          prompt: currentPrompt,
          player1Input: p1.input,
          player1Matched: p1.matched,
          player1Canonical: p1.canonical,
          player1Tier: p1.tier,
          player1Points: p1.points,
          player1AutoCorrected: Boolean(p1.autoCorrected),
          player2Input: timedOut && !trimmed ? '(Timed Out)' : trimmed || '(Skipped)',
          player2Matched: match.matched,
          player2Canonical: match.entry?.answer,
          player2Tier: match.entry?.tier,
          player2Points: p2Points,
          player2AutoCorrected: Boolean(match.autoCorrected),
        };

        setHistory((prev) => [...prev, outcome]);
        playTierSound(
          Math.max(p1.tier || 0, match.entry?.tier || 0) > 0
            ? ((Math.max(p1.tier || 0, match.entry?.tier || 0)) as KrillionTierPoints)
            : undefined
        );
        setDuelP1Pending(null);
        setDuelDuplicateWarning('');
        setInputValue('');
        setRevealKey((k) => k + 1);
        setGameState('ROUND_REVEAL');
      }
    },
    [currentPrompt, gameState, selectedFormat, duelTurn, duelP1Pending, playTierSound, soundEnabled]
  );

  // Round countdown timer
  useEffect(() => {
    if (gameState !== 'PLAYING' || selectedFormat === 'relaxed') return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        if (prev <= 4 && soundEnabled) {
          soundManager.playTick(true);
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [gameState, selectedFormat, roundIndex, duelTurn, soundEnabled]);

  useEffect(() => {
    if (gameState === 'PLAYING' && selectedFormat !== 'relaxed' && timeLeft === 0) {
      handleResolveSingleOrDuelTurn(inputValue, true);
    }
  }, [timeLeft, gameState, selectedFormat, inputValue, handleResolveSingleOrDuelTurn]);

  const handleNextRound = useCallback(() => {
    if (soundEnabled) soundManager.playClick(true);

    const lastOutcome = history[history.length - 1];

    if (selectedFormat === 'endless') {
      if (lastOutcome && !lastOutcome.player1Matched) {
        finalizeDive(history);
        return;
      }
      if (roundIndex + 1 >= deck.length) {
        const more = shufflePrompts(activeModeConfig.prompts, recentByModeRef.current[selectedMode] || []);
        setDeck((prev) => [...prev, ...more]);
      }
      const nextPrompt = deck[roundIndex + 1];
      if (nextPrompt) {
        markPromptsSeen(selectedMode, [nextPrompt.id], activeModeConfig.prompts.length);
      }
      setRoundIndex((prev) => prev + 1);
      setTimeLeft(ROUND_TIME_SECONDS);
      setInputValue('');
      setGameState('PLAYING');
      return;
    }

    if (roundIndex + 1 >= deck.length) {
      finalizeDive(history);
      return;
    }

    setRoundIndex((prev) => prev + 1);
    setDuelTurn(1);
    setDuelP1Pending(null);
    setDuelDuplicateWarning('');
    setTimeLeft(ROUND_TIME_SECONDS);
    setInputValue('');
    setGameState('PLAYING');
  }, [history, selectedFormat, roundIndex, deck, activeModeConfig.prompts, selectedMode, markPromptsSeen, finalizeDive, soundEnabled]);

  useEffect(() => {
    if (gameState !== 'ROUND_REVEAL') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleNextRound();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [gameState, handleNextRound]);

  const groupedSampleAnswers = useMemo(() => {
    if (!latestOutcome) return [];
    return TIER_ORDER.map((tierPts) => {
      const items = latestOutcome.prompt.answers
        .filter((ans) => ans.tier === tierPts)
        .slice(0, 4)
        .map((ans) => ans.answer);
      return {
        tier: KRILLION_TIERS[tierPts],
        samples: items,
      };
    });
  }, [latestOutcome]);

  const sunbeamOpacity = Math.max(0.04, 0.36 - (totalDepthMeters / 4000) * 0.32 - (activeRevealDepth / 1000) * 0.24);

  return (
    <div
      className="w-full h-full min-h-[580px] flex flex-col justify-between text-slate-100 select-none overflow-y-auto relative transition-all duration-700"
      style={{ background: backdropBackground }}
    >
      {/* Underwater Atmospheric Layer: Sunbeams + Rising Bubbles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
        {/* Sunbeams from Surface */}
        <div
          className="absolute inset-x-0 -top-24 h-[420px] transition-opacity duration-700"
          style={{
            opacity: sunbeamOpacity,
            background:
              'conic-gradient(from 160deg at 50% 0%, transparent 0deg, rgba(125,211,252,0.22) 14deg, transparent 28deg, rgba(56,189,248,0.16) 44deg, transparent 62deg, rgba(125,211,252,0.2) 82deg, transparent 102deg)',
          }}
        />

        {/* Ambient Underwater Rising Bubbles */}
        {animationsEnabled &&
          AMBIENT_BUBBLES.map((b) => (
            <motion.div
              key={b.id}
              initial={{ y: '105vh', x: 0, opacity: 0 }}
              animate={{
                y: '-12vh',
                x: [0, b.driftX, -b.driftX * 0.6, b.driftX * 0.4],
                opacity: [0, b.opacity, b.opacity, 0],
              }}
              transition={{
                duration: b.duration,
                delay: b.delay,
                repeat: Infinity,
                ease: 'linear',
              }}
              className="absolute bottom-0 rounded-full border border-sky-200/40 bg-sky-200/10"
              style={{
                left: `${b.leftPct}%`,
                width: `${b.sizePx}px`,
                height: `${b.sizePx}px`,
              }}
            />
          ))}

        {/* Dive Plunge Bubble Surge on Round Reveal */}
        {animationsEnabled && gameState === 'ROUND_REVEAL' && latestOutcome?.player1Matched && (
          <div key={`surge-${revealKey}`}>
            {BURST_BUBBLES.map((b) => (
              <motion.div
                key={b.id}
                initial={{ y: '95%', x: 0, opacity: 0, scale: 0.5 }}
                animate={{
                  y: '-15%',
                  x: b.driftX,
                  opacity: [0, b.opacity, 0],
                  scale: [0.6, 1.15, 0.9],
                }}
                transition={{
                  duration: b.duration,
                  delay: b.delay,
                  ease: 'easeOut',
                }}
                className="absolute bottom-0 rounded-full border border-cyan-200/60 bg-cyan-200/20"
                style={{
                  left: `${b.leftPct}%`,
                  width: `${b.sizePx}px`,
                  height: `${b.sizePx}px`,
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Top In-Game Command Bar */}
      <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-3.5 border-b border-white/10 bg-slate-950/70 backdrop-blur-md shrink-0">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 border border-white/15"
            style={{ backgroundColor: `${activeModeConfig.accent}25`, color: activeModeConfig.accent }}
          >
            <ModeEmblem mode={selectedMode} className="w-5 h-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-white truncate">
              Krillion Unlimited
            </h2>
            <p className="text-xs text-slate-300/80 truncate">
              {activeModeConfig.title} · {FORMAT_OPTIONS.find((f) => f.id === selectedFormat)?.label}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-4 shrink-0 text-xs sm:text-sm tabular-nums">
          {gameState !== 'TITLE_MENU' ? (
            <>
              <div className="hidden md:flex items-center gap-2.5 text-slate-300">
                <span>
                  Round {Math.min(roundIndex + 1, deck.length)}
                  {selectedFormat !== 'endless' ? ` / ${deck.length}` : ''}
                </span>
                <span aria-hidden="true" className="text-slate-600">·</span>
                {selectedFormat === 'duel' ? (
                  <span className="font-semibold text-white">
                    P1: {p1TotalScore} pts · P2: {p2TotalScore} pts
                  </span>
                ) : (
                  <span className="font-semibold text-white flex items-center gap-1.5">
                    <span>{p1TotalScore} pts</span>
                    <span className="text-slate-500">·</span>
                    <span className={oceanZone.colorClass}>
                      {totalDepthMeters.toLocaleString()}m ({oceanZone.name})
                    </span>
                  </span>
                )}
              </div>

              {gameState === 'PLAYING' && selectedFormat === 'endless' && p1TotalScore > 0 && (
                <button
                  type="button"
                  onClick={() => finalizeDive(history)}
                  className="min-h-[36px] px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 font-semibold text-xs whitespace-nowrap transition-colors cursor-pointer"
                >
                  Surface & Cash Out
                </button>
              )}

              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 hover:text-white font-medium text-xs whitespace-nowrap transition-colors cursor-pointer"
              >
                Change Mode
              </button>
            </>
          ) : (
            <div className="text-xs text-slate-300 font-medium">
              Mode Best ({activeModeConfig.badgeText}): <span className="text-white font-bold">{personalBest} pts</span>
            </div>
          )}
        </div>
      </div>

      {/* Main Stage Area */}
      <div className="relative z-10 flex-1 flex flex-col justify-center p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
        <AnimatePresence mode="wait">
          {gameState === 'TITLE_MENU' && (
            <motion.div
              key="title-menu"
              initial={animationsEnabled ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              exit={animationsEnabled ? { opacity: 0, y: -8 } : undefined}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              {/* Hero Intro */}
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-5">
                <div className="space-y-1.5 max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
                    Unblocked Deep-Dive Trivia
                  </p>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    Think deeper than the crowd.
                  </h1>
                  <p className="text-sm text-slate-200/85 leading-relaxed">
                    Common picks keep your sub near the surface for 10–15 pts. Obscure valid answers plunge up to 1,000m down into the Abyssal trench for 100 pts per round.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => startDive()}
                  className="min-h-[48px] px-7 py-3 rounded-xl font-bold text-sm text-slate-950 bg-amber-400 hover:bg-amber-300 active:scale-[0.98] transition-all flex items-center justify-center gap-2 shadow-lg shadow-amber-500/25 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Waves className="w-4 h-4" />
                  <span>Start Dive</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Mode Picker */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs text-slate-300">
                  <span className="font-bold uppercase tracking-wider text-slate-200">Choose Your Deck</span>
                  <span className="tabular-nums">{ALL_MIX_MODE.prompts.length} Total Randomized Prompts</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {KRILLION_MODES.map((mode) => {
                    const isSelected = selectedMode === mode.id;
                    const modeBest = highScores[`${mode.id}:${selectedFormat}`] || 0;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => {
                          setSelectedMode(mode.id);
                          if (soundEnabled) soundManager.playClick(true);
                        }}
                        className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2.5 min-h-[112px] ${
                          isSelected
                            ? 'bg-slate-900/90 border-white/50 shadow-xl'
                            : 'bg-slate-950/60 border-white/10 hover:bg-slate-900/75 hover:border-white/25'
                        }`}
                        style={
                          isSelected
                            ? { boxShadow: `0 0 0 1px ${mode.accent}, 0 14px 28px -12px ${mode.accent}66` }
                            : undefined
                        }
                      >
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-white/10"
                                style={{ backgroundColor: `${mode.accent}22`, color: mode.accent }}
                              >
                                <ModeEmblem mode={mode.id} className="w-4 h-4" />
                              </div>
                              <span className="font-bold text-sm text-white truncate">{mode.title}</span>
                            </div>
                          </div>
                          <p className="text-xs text-slate-300/80 line-clamp-2">{mode.subtitle}</p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums pt-1.5 border-t border-white/10">
                          <span>{mode.prompts.length} prompts</span>
                          <span className={modeBest > 0 ? 'text-sky-300 font-semibold' : ''}>
                            Best: {modeBest} pts
                          </span>
                        </div>
                      </button>
                    );
                  })}

                  {/* All-Mix Mode Card */}
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedMode('all-mix');
                      if (soundEnabled) soundManager.playClick(true);
                    }}
                    className={`text-left p-4 rounded-xl border transition-all cursor-pointer flex flex-col justify-between gap-2 min-h-[104px] sm:col-span-2 lg:col-span-3 ${
                      selectedMode === 'all-mix'
                        ? 'bg-purple-950/60 border-purple-400 shadow-xl'
                        : 'bg-slate-950/60 border-white/10 hover:bg-slate-900/75 hover:border-white/25'
                    }`}
                    style={
                      selectedMode === 'all-mix'
                        ? { boxShadow: '0 0 0 1px #a855f7, 0 14px 28px -12px rgba(168,85,247,0.45)' }
                        : undefined
                    }
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <div className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border border-purple-400/30 bg-purple-500/20 text-purple-300">
                          <ModeEmblem mode="all-mix" className="w-4 h-4" />
                        </div>
                        <span className="font-bold text-sm text-white">All-Mix Mega Deck</span>
                      </div>
                      <span className="text-xs text-slate-300 tabular-nums">
                        {ALL_MIX_MODE.prompts.length} prompts · Best: {highScores[`all-mix:${selectedFormat}`] || 0} pts
                      </span>
                    </div>
                    <p className="text-xs text-slate-300/85">
                      Shuffles Classic, Minecraft, Fortnite, Roblox, FNAF & Horror, and Gaming Legends into a completely randomized ocean run.
                    </p>
                  </button>
                </div>
              </div>

              {/* Format Picker + Depth Tier Cross-Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                <div className="lg:col-span-7 space-y-2.5">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                    Match Format
                  </span>
                  <div className="grid grid-cols-2 gap-2.5">
                    {FORMAT_OPTIONS.map((fmt) => {
                      const active = selectedFormat === fmt.id;
                      return (
                        <button
                          key={fmt.id}
                          type="button"
                          onClick={() => {
                            setSelectedFormat(fmt.id);
                            if (soundEnabled) soundManager.playClick(true);
                          }}
                          className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer flex items-start gap-2.5 min-h-[62px] ${
                            active
                              ? 'bg-sky-500/20 border-sky-400 text-white shadow-lg shadow-sky-500/10'
                              : 'bg-slate-950/60 border-white/10 text-slate-300 hover:bg-slate-900/75'
                          }`}
                        >
                          <div className={`mt-0.5 shrink-0 ${active ? 'text-sky-300' : 'text-slate-400'}`}>
                            {fmt.icon}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white whitespace-nowrap truncate">{fmt.label}</div>
                            <div className="text-[11px] text-slate-400 truncate">{fmt.detail}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-2.5">
                  <span className="block text-xs font-bold uppercase tracking-wider text-slate-200">
                    Ocean Depth Tiers
                  </span>
                  <div className="bg-slate-950/70 border border-white/10 rounded-xl p-3.5 grid grid-cols-3 gap-2.5 text-xs tabular-nums">
                    {TIER_ORDER.map((pts) => {
                      const t = KRILLION_TIERS[pts];
                      return (
                        <div key={pts} className="flex flex-col gap-0.5">
                          <span className={`font-bold ${t.textClass}`}>{t.name}</span>
                          <span className="text-[11px] text-slate-300">{t.points} pts · {t.depthMeters}m</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {(gameState === 'PLAYING' || gameState === 'ROUND_REVEAL') && currentPrompt && (
            <motion.div
              key="active-stage"
              initial={animationsEnabled ? { opacity: 0 } : false}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
            >
              {/* Primary Prompt / Reveal Column */}
              <div className="lg:col-span-8 flex flex-col justify-center">
                {gameState === 'PLAYING' && (
                  <motion.div
                    key={`playing-${roundIndex}-${duelTurn}`}
                    initial={animationsEnabled ? { opacity: 0, y: 10 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-5"
                  >
                    {/* Timer & Round Status */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs sm:text-sm tabular-nums">
                        <div className="flex items-center gap-2 text-slate-200">
                          <span className="font-bold text-white">
                            {selectedFormat === 'duel'
                              ? `Player ${duelTurn}'s Turn`
                              : `Prompt ${roundIndex + 1}${selectedFormat !== 'endless' ? ` of ${deck.length}` : ''}`}
                          </span>
                          {selectedFormat !== 'duel' && streak > 0 && (
                            <>
                              <span aria-hidden="true" className="text-slate-500">·</span>
                              <span className="text-amber-300 font-semibold">{streak} Streak</span>
                            </>
                          )}
                        </div>

                        {selectedFormat !== 'relaxed' ? (
                          <div
                            className={`flex items-center gap-1.5 font-mono font-bold ${
                              timeLeft <= 4
                                ? 'text-rose-400'
                                : timeLeft <= 9
                                ? 'text-amber-300'
                                : 'text-sky-300'
                            }`}
                          >
                            <Clock className="w-4 h-4" />
                            <span>{timeLeft}s</span>
                          </div>
                        ) : (
                          <span className="text-slate-300 font-medium">Untimed Practice</span>
                        )}
                      </div>

                      {selectedFormat !== 'relaxed' && (
                        <div className="w-full h-2 bg-slate-950/90 rounded-full overflow-hidden border border-white/10">
                          <div
                            className={`h-full transition-all duration-1000 ease-linear ${
                              timeLeft <= 4
                                ? 'bg-rose-500'
                                : timeLeft <= 9
                                ? 'bg-amber-400'
                                : 'bg-sky-400'
                            }`}
                            style={{ width: `${(timeLeft / ROUND_TIME_SECONDS) * 100}%` }}
                          />
                        </div>
                      )}
                    </div>

                    {/* Clean Prompt Card — Zero Hints or Spoilers */}
                    <div className="bg-slate-950/75 border border-white/15 rounded-2xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-md">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-sky-300/90">
                          <ModeEmblem mode={selectedMode} className="w-3.5 h-3.5" />
                          <span>{activeModeConfig.title}</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                          {currentPrompt.prompt}
                        </h2>
                      </div>

                      {duelDuplicateWarning && (
                        <div className="p-3 rounded-xl bg-rose-500/15 border border-rose-500/35 text-rose-200 text-xs font-medium">
                          {duelDuplicateWarning}
                        </div>
                      )}

                      <form
                        onSubmit={(e) => {
                          e.preventDefault();
                          if (!inputValue.trim()) {
                            inputRef.current?.focus();
                            return;
                          }
                          handleResolveSingleOrDuelTurn(inputValue, false);
                        }}
                        className="space-y-3"
                      >
                        <div className="relative flex items-center gap-2">
                          <input
                            ref={inputRef}
                            type={selectedFormat === 'duel' && hideDuelInput ? 'password' : 'text'}
                            value={inputValue}
                            onChange={(e) => {
                              setInputValue(e.target.value);
                              if (duelDuplicateWarning) setDuelDuplicateWarning('');
                            }}
                            placeholder={
                              selectedFormat === 'duel'
                                ? `Player ${duelTurn}, type your rarest valid answer...`
                                : 'Type the rarest valid answer you know...'
                            }
                            autoComplete="off"
                            spellCheck={false}
                            className="w-full min-h-[54px] px-4 py-3 rounded-xl bg-slate-900/95 border border-white/15 focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/25 text-base sm:text-lg text-white placeholder:text-slate-500 transition-colors"
                          />

                          {selectedFormat === 'duel' && (
                            <button
                              type="button"
                              onClick={() => setHideDuelInput((prev) => !prev)}
                              title={hideDuelInput ? 'Show typed answer' : 'Hide typed answer from opponent'}
                              className="min-h-[54px] px-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer shrink-0"
                            >
                              {hideDuelInput ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-3 pt-1">
                          <button
                            type="button"
                            onClick={() => handleResolveSingleOrDuelTurn('', false)}
                            className="min-h-[44px] px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white text-sm font-semibold flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <SkipForward className="w-4 h-4" />
                            <span>Skip</span>
                          </button>

                          <button
                            type="submit"
                            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-sky-400 hover:bg-sky-300 text-slate-950 font-bold text-sm flex items-center gap-2 transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shadow-lg shadow-sky-500/20"
                          >
                            <span>Dive & Submit</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </form>
                    </div>
                  </motion.div>
                )}

                {gameState === 'ROUND_REVEAL' && latestOutcome && (
                  <motion.div
                    key={`reveal-${revealKey}`}
                    initial={animationsEnabled ? { opacity: 0, y: 14 } : false}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.28 }}
                    className="bg-slate-950/80 border border-white/15 rounded-2xl p-5 sm:p-6 space-y-5 shadow-2xl backdrop-blur-md"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
                      <div className="min-w-0">
                        <p className="text-xs text-slate-400 truncate">{latestOutcome.prompt.prompt}</p>
                        {selectedFormat !== 'duel' ? (
                          <div>
                            <div className="flex flex-wrap items-center gap-2.5 mt-1.5">
                              {latestOutcome.player1Matched && latestOutcome.player1Tier ? (
                                <>
                                  <div className="w-6 h-6 rounded-lg bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center shrink-0">
                                    <Check className="w-4 h-4 text-emerald-300" />
                                  </div>
                                  <span className="text-xl font-extrabold text-white">
                                    {latestOutcome.player1Canonical}
                                  </span>
                                  <span className="text-slate-500">·</span>
                                  <span className={`font-bold text-sm tabular-nums flex items-center gap-1.5 ${KRILLION_TIERS[latestOutcome.player1Tier].textClass}`}>
                                    {latestOutcome.player1Tier === 100 && <Sparkles className="w-4 h-4" />}
                                    <span>
                                      {KRILLION_TIERS[latestOutcome.player1Tier].name} (+{latestOutcome.player1Points} pts ·{' '}
                                      <AnimatedNumber value={KRILLION_TIERS[latestOutcome.player1Tier].depthMeters} durationMs={900} suffix="m" />)
                                    </span>
                                  </span>
                                </>
                              ) : (
                                <>
                                  <div className="w-6 h-6 rounded-lg bg-rose-500/20 border border-rose-400/40 flex items-center justify-center shrink-0">
                                    <X className="w-4 h-4 text-rose-300" />
                                  </div>
                                  <span className="text-lg font-bold text-rose-300">
                                    {latestOutcome.player1Input} — Not in answer deck (0m)
                                  </span>
                                </>
                              )}
                            </div>
                            {latestOutcome.player1Matched &&
                              latestOutcome.player1AutoCorrected &&
                              latestOutcome.player1Canonical &&
                              latestOutcome.player1Input.trim().toLowerCase() !== latestOutcome.player1Canonical.toLowerCase() && (
                                <p className="text-xs text-sky-300/85 mt-1.5 pl-8">
                                  Auto-corrected from &ldquo;{latestOutcome.player1Input}&rdquo;
                                </p>
                              )}
                          </div>
                        ) : (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                              <div className="text-xs text-slate-400">Player 1</div>
                              <div className="font-bold text-white mt-0.5">
                                {latestOutcome.player1Matched ? latestOutcome.player1Canonical : latestOutcome.player1Input}
                              </div>
                              {latestOutcome.player1Matched &&
                                latestOutcome.player1AutoCorrected &&
                                latestOutcome.player1Canonical &&
                                latestOutcome.player1Input.trim().toLowerCase() !== latestOutcome.player1Canonical.toLowerCase() && (
                                  <div className="text-[11px] text-sky-300/85 mt-0.5">
                                    Auto-corrected from &ldquo;{latestOutcome.player1Input}&rdquo;
                                  </div>
                                )}
                              <div className="text-xs mt-1 tabular-nums text-sky-300 font-semibold">
                                {latestOutcome.player1Matched && latestOutcome.player1Tier
                                  ? `${KRILLION_TIERS[latestOutcome.player1Tier].name} · +${latestOutcome.player1Points} pts (${KRILLION_TIERS[latestOutcome.player1Tier].depthMeters}m)`
                                  : 'Surfaced · 0 pts'}
                              </div>
                            </div>
                            <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                              <div className="text-xs text-slate-400">Player 2</div>
                              <div className="font-bold text-white mt-0.5">
                                {latestOutcome.player2Matched ? latestOutcome.player2Canonical : latestOutcome.player2Input}
                              </div>
                              {latestOutcome.player2Matched &&
                                latestOutcome.player2AutoCorrected &&
                                latestOutcome.player2Canonical &&
                                latestOutcome.player2Input &&
                                latestOutcome.player2Input.trim().toLowerCase() !== latestOutcome.player2Canonical.toLowerCase() && (
                                  <div className="text-[11px] text-amber-300/85 mt-0.5">
                                    Auto-corrected from &ldquo;{latestOutcome.player2Input}&rdquo;
                                  </div>
                                )}
                              <div className="text-xs mt-1 tabular-nums text-amber-300 font-semibold">
                                {latestOutcome.player2Matched && latestOutcome.player2Tier
                                  ? `${KRILLION_TIERS[latestOutcome.player2Tier].name} · +${latestOutcome.player2Points} pts (${KRILLION_TIERS[latestOutcome.player2Tier].depthMeters}m)`
                                  : 'Surfaced · 0 pts'}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={handleNextRound}
                        className="min-h-[44px] px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer shadow-lg shadow-amber-500/20"
                      >
                        <span>
                          {selectedFormat === 'endless' && !latestOutcome.player1Matched
                            ? 'View Summary'
                            : selectedFormat !== 'endless' && roundIndex + 1 >= deck.length
                            ? 'Finish Dive'
                            : 'Next Round'}
                        </span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>

                    {/* All 6 Tiers Sample Explorer */}
                    <div className="space-y-2.5">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Depth Tier Answers in This Prompt
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {groupedSampleAnswers.map(({ tier, samples }) => {
                          const isHit =
                            latestOutcome.player1Tier === tier.points ||
                            latestOutcome.player2Tier === tier.points;
                          return (
                            <div
                              key={tier.points}
                              className={`p-3 rounded-xl border transition-all ${
                                isHit
                                  ? `${tier.bgClass} ${tier.borderClass} shadow-md`
                                  : 'bg-slate-900/65 border-white/10'
                              }`}
                            >
                              <div className="flex items-center justify-between text-xs font-bold tabular-nums mb-1.5">
                                <span className={tier.textClass}>{tier.name}</span>
                                <span className="text-slate-300">
                                  {tier.points} pts · {tier.depthMeters}m
                                </span>
                              </div>
                              <p className="text-xs text-slate-300 leading-relaxed">
                                {samples.length > 0 ? samples.join(', ') : '—'}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Live Animated Underwater Depth Shaft */}
              <div className="lg:col-span-4">
                <DiveDepthShaft
                  gameState={gameState}
                  revealKey={revealKey}
                  p1Tier={latestOutcome?.player1Tier}
                  p2Tier={latestOutcome?.player2Tier}
                  isDuel={selectedFormat === 'duel'}
                  animationsEnabled={animationsEnabled}
                />
              </div>
            </motion.div>
          )}

          {gameState === 'GAME_OVER' && (
            <motion.div
              key="game-over"
              initial={animationsEnabled ? { opacity: 0, y: 12 } : false}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28 }}
              className="max-w-3xl w-full mx-auto space-y-5"
            >
              <div className="bg-slate-950/80 border border-white/15 rounded-2xl p-6 space-y-6 shadow-2xl backdrop-blur-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
                  <div className="space-y-1">
                    {selectedFormat === 'duel' ? (
                      <>
                        <p className="text-xs font-semibold uppercase tracking-widest text-amber-400">
                          1v1 Duel Complete
                        </p>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                          {p1TotalScore > p2TotalScore
                            ? 'Player 1 Wins the Dive'
                            : p2TotalScore > p1TotalScore
                            ? 'Player 2 Wins the Dive'
                            : 'Draw! Dead Even Depth'}
                        </h2>
                        <p className="text-sm text-slate-300 tabular-nums">
                          Player 1: {p1TotalScore} pts ({(p1TotalScore * 10).toLocaleString()}m) · Player 2: {p2TotalScore} pts ({(p2TotalScore * 10).toLocaleString()}m)
                        </p>
                      </>
                    ) : (
                      (() => {
                        const avg = history.length > 0 ? p1TotalScore / history.length : 0;
                        const rank = getDiveRank(avg);
                        return (
                          <>
                            <p className="text-xs font-semibold uppercase tracking-widest text-sky-300">
                              Dive Log · {activeModeConfig.title}
                            </p>
                            <h2 className={`text-2xl sm:text-3xl font-extrabold ${rank.color}`}>
                              {rank.title}
                            </h2>
                            <p className="text-sm text-slate-300">{rank.summary}</p>
                          </>
                        );
                      })()
                    )}
                  </div>

                  <div className="flex flex-col items-start sm:items-end tabular-nums shrink-0">
                    <div className="text-3xl font-black text-white">
                      {p1TotalScore} <span className="text-base font-semibold text-slate-400">pts</span>
                    </div>
                    <div className="text-xs text-sky-300 font-semibold">
                      {totalDepthMeters.toLocaleString()}m Total Ocean Depth
                    </div>
                    {awardedGp > 0 && (
                      <div className="flex items-center gap-1.5 text-xs text-emerald-300 font-semibold mt-1">
                        <Award className="w-3.5 h-3.5" />
                        <span>+{awardedGp} GP Earned</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Stats Row */}
                {selectedFormat !== 'duel' && (
                  <div className="grid grid-cols-3 gap-3 text-center tabular-nums">
                    <div className="p-3 rounded-xl bg-slate-900/75 border border-white/10">
                      <div className="text-xs text-slate-400">Rounds Cleared</div>
                      <div className="text-lg font-bold text-white mt-0.5">
                        {history.filter((h) => h.player1Matched).length} / {history.length}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/75 border border-white/10">
                      <div className="text-xs text-slate-400">Best Streak</div>
                      <div className="text-lg font-bold text-amber-300 mt-0.5">{bestStreak}</div>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-900/75 border border-white/10">
                      <div className="text-xs text-slate-400">Mode Best</div>
                      <div className="text-lg font-bold text-sky-300 mt-0.5">
                        {Math.max(personalBest, p1TotalScore)} pts
                      </div>
                    </div>
                  </div>
                )}

                {/* Round Breakdown */}
                <div className="max-h-56 overflow-y-auto divide-y divide-white/5 border border-white/10 rounded-xl bg-slate-900/60">
                  {history.map((item, idx) => (
                    <div key={`${item.prompt.id}-${idx}`} className="px-4 py-2.5 flex items-center justify-between gap-4 text-xs">
                      <div className="min-w-0">
                        <p className="text-slate-400 truncate">{item.prompt.prompt}</p>
                        <p className="text-white font-semibold truncate mt-0.5">
                          {item.player1Matched ? item.player1Canonical : item.player1Input}
                          {selectedFormat === 'duel' && (
                            <span className="text-slate-400 font-normal">
                              {' '}vs {item.player2Matched ? item.player2Canonical : item.player2Input}
                            </span>
                          )}
                        </p>
                      </div>
                      <div className="shrink-0 tabular-nums font-bold text-right">
                        {item.player1Matched && item.player1Tier ? (
                          <span className={KRILLION_TIERS[item.player1Tier].textClass}>
                            +{item.player1Points} pts · {KRILLION_TIERS[item.player1Tier].depthMeters}m
                          </span>
                        ) : (
                          <span className="text-rose-400">0 pts · 0m</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => setGameState('TITLE_MENU')}
                    className="min-h-[44px] px-5 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-sm flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Trophy className="w-4 h-4" />
                    <span>Change Mode</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => startDive()}
                    className="min-h-[44px] px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-sm flex items-center gap-2 transition-all active:scale-[0.98] cursor-pointer whitespace-nowrap shadow-lg shadow-amber-500/20"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>Dive Again</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};
