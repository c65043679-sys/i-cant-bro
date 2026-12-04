import React, { useRef, useState, useEffect, useMemo, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ChevronLeft, Info, Gamepad2, Maximize2, Minimize2, Save, CheckCircle2, Heart, Zap, Moon, ZoomIn, Crown, ShieldAlert, Clock, Star, Users2, Expand, Shrink } from 'lucide-react';
import { getAllGames } from '../utils/getAllGames';
import { useAuth } from '../components/AuthContext';
import { useSettings } from '../components/SettingsContext';
import { useAchievements } from '../components/AchievementsContext';
import { usePlayTimeTracker } from '../hooks/usePlayTimeTracker';
import { db } from '../lib/firebase';
import { doc, setDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { GameCard } from '../components/GameCard';
import { recordRecentlyPlayed } from '../utils/recentlyPlayed';
import { useEasterEgg } from '../context/EasterEggContext';
import { KrillionGame } from '../components/KrillionGame';

export const Play: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user, profile, toggleFavorite, isOwner } = useAuth();
  const { settings, updateSetting, triggerPanic } = useSettings();
  const { unlockAchievement, incrementProgress, recordGamePlay, addGameTimePoints } = useAchievements();
  const { solvePart } = useEasterEgg();
  const { sessionSeconds, formattedSessionTime, formattedTotalPlayTime } = usePlayTimeTracker();

  // Easter egg tracking refs
  const zoomSeqRef = useRef<Array<{ scale: number; time: number }>>([]);
  const fillToggleTimesRef = useRef<number[]>([]);
  const favToggleTimesRef = useRef<number[]>([]);
  const allGames = useMemo(() => getAllGames(), []);
  const game = useMemo(() => {
    return allGames.find((g) => g.id === id);
  }, [allGames, id]);
  const [godModeAura, setGodModeAura] = useState(() => localStorage.getItem('nexus_godmode_aura') === 'true');

  useEffect(() => {
    const handleToggle = (e: CustomEvent) => setGodModeAura(!!e.detail);
    window.addEventListener('nexus_godmode_toggle' as any, handleToggle);

    let unsub: (() => void) | null = null;
    try {
      unsub = onSnapshot(doc(db, 'config', 'effects'), (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.data();
          if (typeof data.godModeAura === 'boolean') {
            setGodModeAura(data.godModeAura);
          }
        }
      }, (err) => console.warn('Play page effects listener error:', err));
    } catch (e) {
      console.error('Play page effects listener setup error:', e);
    }

    return () => {
      window.removeEventListener('nexus_godmode_toggle' as any, handleToggle);
      if (unsub) unsub();
    };
  }, []);

  const containerRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [containerWidth, setContainerWidth] = useState<number>(0);
  const [containerHeight, setContainerHeight] = useState<number>(0);
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [isExpanded, setIsExpanded] = useState<boolean>(() => localStorage.getItem('nexus_player_expanded') !== 'false');
  const [isNearFullscreen, setIsNearFullscreen] = useState<boolean>(false);
  const fsProximityRef = useRef<HTMLDivElement>(null);
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);
  const recordedGameIdRef = useRef<string | null>(null);

  const hideFullscreenControls = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
      inactivityTimerRef.current = null;
    }
    setIsNearFullscreen(false);
  }, []);

  const showFullscreenControls = useCallback(() => {
    setIsNearFullscreen(true);
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    // Auto-hide after 2.5 seconds of inactivity
    inactivityTimerRef.current = setTimeout(() => {
      setIsNearFullscreen(false);
    }, 2500);
  }, []);

  // Record game play and initial achievements ONCE per unique game id
  useEffect(() => {
    if (!id || !game || recordedGameIdRef.current === id) return;
    recordedGameIdRef.current = id;

    try {
      recordGamePlay(id);
      recordRecentlyPlayed(id);
      unlockAchievement('first_blood');
      incrementProgress('veteran_gamer', 1);
      incrementProgress('custom_game_tester', 1);
      const hour = new Date().getHours();
      if (hour >= 22 || hour < 5) {
        unlockAchievement('night_owl');
      }

      // Part 11: The Triumvirate of Trials (worlds-hardest-game -> retro-bowl -> super-mario-64)
      const key = 'nexus_triumvirate_seq';
      const prev = JSON.parse(sessionStorage.getItem(key) || '[]');
      const next = [...prev, id].slice(-3);
      sessionStorage.setItem(key, JSON.stringify(next));
      if (next[0] === 'worlds-hardest-game' && next[1] === 'retro-bowl' && next[2] === 'super-mario-64') {
        solvePart(11, 'live_action');
      }
    } catch (e) {
      console.error(e);
    }
  }, [id, game, recordGamePlay, unlockAchievement, incrementProgress, solvePart]);

  // Active playtime reward timer: +10 pts every 60 seconds of active playing
  useEffect(() => {
    if (!id) return;
    const playTimer = setInterval(() => {
      try {
        addGameTimePoints(10);
      } catch (e) {}
    }, 60000);

    return () => clearInterval(playTimer);
  }, [id, addGameTimePoints]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      const active = !!document.fullscreenElement;
      setIsFullscreen(active);
      if (active) {
        try { unlockAchievement('fullscreen_pro'); } catch (e) {}
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  // Proximity detection: only show the fullscreen controls when the mouse cursor is close to them
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!fsProximityRef.current) return;
      const rect = fsProximityRef.current.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const distance = Math.hypot(e.clientX - centerX, e.clientY - centerY);

      // If mouse is within 100px of the button controls area, show it; otherwise immediately auto-hide
      if (distance <= 100) {
        showFullscreenControls();
      } else {
        hideFullscreenControls();
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [showFullscreenControls, hideFullscreenControls]);

  useEffect(() => {
    const handleGameKeyDown = (e: KeyboardEvent) => {
      const key = settings.panicKey;
      let isMatch = false;
      if (key === 'Backquote' && (e.code === 'Backquote' || e.key === '`' || e.key === '~' || e.keyCode === 192 || e.which === 192)) isMatch = true;
      if (key === 'Escape' && (e.code === 'Escape' || e.key === 'Escape' || e.keyCode === 27 || e.which === 27)) isMatch = true;
      if (key === 'AltP' && (e.altKey || e.metaKey) && (e.code === 'KeyP' || e.key === 'p' || e.key === 'P' || e.keyCode === 80 || e.which === 80)) isMatch = true;
      if (key === 'AltZ' && (e.altKey || e.metaKey) && (e.code === 'KeyZ' || e.key === 'z' || e.key === 'Z' || e.keyCode === 90 || e.which === 90)) isMatch = true;

      if (isMatch) {
        try {
          e.preventDefault();
          e.stopPropagation();
        } catch (err) {}
        if (document.fullscreenElement) {
          try { document.exitFullscreen().catch(() => {}); } catch (err) {}
        }
        triggerPanic();
      }
    };

    window.addEventListener('keydown', handleGameKeyDown, true);
    document.addEventListener('keydown', handleGameKeyDown, true);

    const checkIframe = () => {
      try {
        if (iframeRef.current?.contentWindow) {
          iframeRef.current.contentWindow.removeEventListener('keydown', handleGameKeyDown, true);
          iframeRef.current.contentWindow.addEventListener('keydown', handleGameKeyDown, true);
        }
        if (iframeRef.current?.contentDocument) {
          iframeRef.current.contentDocument.removeEventListener('keydown', handleGameKeyDown, true);
          iframeRef.current.contentDocument.addEventListener('keydown', handleGameKeyDown, true);
        }
      } catch (err) {
        // Cross-origin restriction
      }
    };

    checkIframe();
    const interval = setInterval(checkIframe, 500);

    return () => {
      window.removeEventListener('keydown', handleGameKeyDown, true);
      document.removeEventListener('keydown', handleGameKeyDown, true);
      clearInterval(interval);
    };
  }, [settings.panicKey, triggerPanic]);

  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateDims = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
        setContainerHeight(containerRef.current.clientHeight);
      }
    };

    updateDims();

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.target.clientWidth);
        setContainerHeight(entry.target.clientHeight);
      }
    });
    
    resizeObserver.observe(containerRef.current);
    window.addEventListener('resize', updateDims);
    
    return () => {
      resizeObserver.disconnect();
      window.removeEventListener('resize', updateDims);
    };
  }, [id, isExpanded, isFullscreen]);

  useEffect(() => {
    // Focus game iframe when loading or switching games
    const timer = setTimeout(() => {
      if (iframeRef.current) {
        iframeRef.current.focus();
      }
    }, 1200);
    return () => clearTimeout(timer);
  }, [id]);

  // Get related games (same category) and prioritize top/featured ones
  const relatedGames = game 
    ? allGames.filter(g => g.category === game.category && g.id !== game.id)
        .sort((a, b) => {
          if (a.featured && !b.featured) return -1;
          if (!a.featured && b.featured) return 1;
          if (a.trending && !b.trending) return -1;
          if (!a.trending && b.trending) return 1;
          return (b.rating || 0) - (a.rating || 0);
        })
        .slice(0, 10) 
    : [];

  const isFavorited = profile?.favorites?.includes(game?.id || '');

  const lastToggleExpandedTimeRef = useRef<number>(0);

  const handleToggleExpanded = (e?: React.SyntheticEvent) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    const now = Date.now();
    // Debounce rapid double-events (e.g. pointerdown followed immediately by click)
    if (now - lastToggleExpandedTimeRef.current < 250) {
      return;
    }
    lastToggleExpandedTimeRef.current = now;

    // Immediately reclaim focus from iframe to page
    if (document.activeElement?.tagName?.toLowerCase() === 'iframe') {
      try {
        (document.activeElement as HTMLElement)?.blur();
        window.focus();
      } catch (err) {}
    }

    // Part 30: The Red Square Accord (3 toggles on hardest game)
    if (id === 'worlds-hardest-game') {
      fillToggleTimesRef.current.push(now);
      fillToggleTimesRef.current = fillToggleTimesRef.current.filter(t => now - t <= 5000);
      if (fillToggleTimesRef.current.length >= 3) {
        solvePart(30, 'live_action');
      }
    }

    setIsExpanded(prev => {
      const next = !prev;
      try {
        localStorage.setItem('nexus_player_expanded', String(next));
      } catch (err) {}
      return next;
    });

    // Force recalculation of container bounds across transition
    const updateDimensions = () => {
      if (containerRef.current) {
        setContainerWidth(containerRef.current.clientWidth);
        setContainerHeight(containerRef.current.clientHeight);
      }
    };
    requestAnimationFrame(updateDimensions);
    setTimeout(updateDimensions, 60);
    setTimeout(updateDimensions, 320);
  };

  const handleToggleFavorite = async () => {
    if (game?.id) {
      // Part 31: The Fickle Constellation
      const now = Date.now();
      favToggleTimesRef.current.push(now);
      favToggleTimesRef.current = favToggleTimesRef.current.filter(t => now - t <= 6000);
      if (favToggleTimesRef.current.length >= 3) {
        solvePart(31, 'live_action');
      }

      await toggleFavorite(game.id);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch((err) => {
        console.error(`Error attempting to enable fullscreen: ${err.message}`);
      });
    } else {
      document.exitFullscreen();
    }
  };

  const handleSaveData = async () => {
    if (!user || !game) return;
    
    setIsSaving(true);
    try {
      const saveRef = doc(db, 'users', user.uid, 'saves', game.id);
      await setDoc(saveRef, {
        userId: user.uid,
        gameId: game.id,
        updatedAt: serverTimestamp(),
        lastPlayed: serverTimestamp(),
        data: {
          score: Math.floor(Math.random() * 1000),
          level: 1,
          timestamp: Date.now()
        }
      });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving game data:', error);
    } finally {
      setIsSaving(false);
    }
  };

  if (!game) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Game Not Found</h1>
        <Link to="/" className="text-accent hover:underline flex items-center gap-2">
          <ChevronLeft className="w-4 h-4" /> Go back Home
        </Link>
      </div>
    );
  }

  const isRuffleFlashGame = game ? (
    game.aspectRatio === 'five-four' ||
    (game.nativeWidth === 1000 && game.nativeHeight === 800) ||
    ((
      game.iframe.includes('hub-pro.github.io/games/') || 
      game.iframe.includes('class811.github.io') ||
      game.iframe.includes('theimpossiblequiz-online') ||
      game.iframe.includes('bloxorzunblocked') ||
      game.iframe.includes('happy-wheels-online')
    ) && 
    !game.iframe.includes('/slope/') && 
    !game.iframe.includes('/supermario64/') && 
    !game.iframe.includes('/superhot/') && 
    !game.iframe.includes('/animalcrossing') && 
    !game.iframe.includes('/aceattorney/') &&
    !game.iframe.includes('/rocketsoccer/') &&
    !game.iframe.includes('/wordle/') &&
    !game.iframe.includes('/drawthehill/') &&
    !game.iframe.includes('/motox3m'))
  ) : false;

  const effectiveAspectRatio = game?.aspectRatio || (isRuffleFlashGame ? 'five-four' : undefined);
  const globalScaleMultiplier = (settings.gameScale || 100) / 100;

  return (
    <div className={`flex-1 transition-all duration-500 mx-auto p-4 sm:p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative ${
      isExpanded ? 'w-full max-w-[1920px]' : 'max-w-[1440px]'
    } ${settings.theaterMode ? 'bg-black/80 rounded-3xl p-6 transition-colors' : ''}`}>
      <div className="flex items-center justify-between">
        <Link 
          to="/" 
          onClick={() => {
            if (document.activeElement?.tagName?.toLowerCase() === 'iframe') {
              try { (document.activeElement as HTMLElement)?.blur(); window.focus(); } catch (e) {}
            }
          }}
          className="flex items-center gap-3 text-slate-400 hover:text-white transition-colors group cursor-pointer"
        >
          <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white/10 transition-colors">
            <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
          </div>
          <span className="text-sm font-semibold uppercase tracking-widest text-slate-500">Nexus Core</span>
        </Link>
        <div 
          className="flex items-center gap-3 flex-wrap sm:flex-nowrap select-none"
          onMouseEnter={() => {
            if (document.activeElement?.tagName?.toLowerCase() === 'iframe') {
              try {
                (document.activeElement as HTMLElement)?.blur();
                window.focus();
              } catch (e) {}
            }
          }}
        >
          <button
            type="button"
            draggable={false}
            onClick={triggerPanic}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-red-500/20 hover:bg-red-500/30 text-red-300 border border-red-500/40 transition-all shadow-lg shadow-red-500/10 cursor-pointer active:scale-95 group/topPanic select-none"
            title={`Emergency Panic Redirect (${settings.panicKey})`}
          >
            <ShieldAlert className="w-3.5 h-3.5 text-red-400 group-hover/topPanic:scale-110 transition-transform pointer-events-none" />
            <span className="pointer-events-none">Panic</span>
            <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-red-200 uppercase font-bold pointer-events-none">
              {(() => {
                switch (settings.panicKey) {
                  case 'Backquote': return '`';
                  case 'Escape': return 'Esc';
                  case 'AltP': return 'Alt+P';
                  case 'AltZ': return 'Alt+Z';
                  default: return 'Alt+P';
                }
              })()}
            </span>
          </button>

          <button
            type="button"
            draggable={false}
            onDragStart={(e) => e.preventDefault()}
            onPointerDown={(e) => {
              if (e.button === 0) {
                handleToggleExpanded(e);
              }
            }}
            onClick={handleToggleExpanded}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer active:scale-95 select-none ${
              isExpanded 
                ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
            title={isExpanded ? "Collapse Stage Width" : "Fill Available Stage Width"}
          >
            {isExpanded ? <Shrink className="w-3.5 h-3.5 pointer-events-none" /> : <Expand className="w-3.5 h-3.5 pointer-events-none" />}
            <span className="hidden sm:inline pointer-events-none select-none">{isExpanded ? 'Full Space' : 'Fill Space'}</span>
          </button>

          <button
            type="button"
            draggable={false}
            onClick={() => updateSetting('theaterMode', !settings.theaterMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer active:scale-95 select-none ${
              settings.theaterMode 
                ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-lg shadow-[var(--accent)]/20' 
                : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
            }`}
            title="Toggle Theater Dimmed Lighting"
          >
            <Moon className="w-3.5 h-3.5 pointer-events-none" />
            <span className="hidden sm:inline pointer-events-none">Theater</span>
          </button>

          {game.isBuiltIn && (
            <button
              type="button"
              draggable={false}
              onClick={toggleFullscreen}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-all border cursor-pointer active:scale-95 select-none bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white"
              title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5 pointer-events-none" /> : <Maximize2 className="w-3.5 h-3.5 pointer-events-none" />}
              <span className="hidden sm:inline pointer-events-none">{isFullscreen ? 'Exit Full' : 'Fullscreen'}</span>
            </button>
          )}

          <div className="flex items-center bg-white/5 border border-white/10 rounded-full px-2 py-0.5 text-xs font-bold text-slate-400 select-none">
            <ZoomIn className="w-3.5 h-3.5 mr-1 text-slate-500 shrink-0 pointer-events-none" />
            {[80, 90, 100, 110, 125].map((scale) => (
              <button
                key={scale}
                type="button"
                draggable={false}
                onClick={() => {
                  updateSetting('gameScale', scale);

                  // Part 13: Optical Harmonic (80% -> 125% -> 100%)
                  const now = Date.now();
                  zoomSeqRef.current.push({ scale, time: now });
                  zoomSeqRef.current = zoomSeqRef.current.filter(t => now - t.time <= 10000);
                  const lastThree = zoomSeqRef.current.slice(-3).map(t => t.scale);
                  if (lastThree[0] === 80 && lastThree[1] === 125 && lastThree[2] === 100) {
                    solvePart(13, 'live_action');
                  }
                }}
                className={`px-2 py-0.5 rounded-full transition-all text-[10px] cursor-pointer select-none ${
                  settings.gameScale === scale ? 'bg-[var(--accent)] text-white font-bold' : 'hover:text-white'
                }`}
              >
                {scale}%
              </button>
            ))}
          </div>

          {/* Active Session Play Time Indicator */}
          <div 
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/5 border border-white/10 text-slate-300 font-mono select-none"
            title={`Session Play Time: ${formattedSessionTime} • Total Profile Play Time: ${formattedTotalPlayTime}`}
          >
            <Clock className="w-3.5 h-3.5 text-[var(--accent)] animate-pulse pointer-events-none" />
            <span className="pointer-events-none">{formattedSessionTime}</span>
          </div>

          {user && (
            <>
              <button
                type="button"
                draggable={false}
                onClick={handleToggleFavorite}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border cursor-pointer active:scale-95 select-none ${
                  isFavorited 
                    ? 'bg-rose-500/20 border-rose-500/30 text-rose-500' 
                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Heart className={`w-3.5 h-3.5 pointer-events-none ${isFavorited ? 'fill-current' : ''}`} />
                <span className="pointer-events-none">{isFavorited ? 'Favorited' : 'Favorite'}</span>
              </button>
              <button
                type="button"
                draggable={false}
                onClick={handleSaveData}
                disabled={isSaving}
                className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold transition-all duration-300 border cursor-pointer active:scale-95 select-none ${
                  saveSuccess 
                    ? 'bg-green-500/20 border-green-500/30 text-green-400' 
                    : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {isSaving ? (
                  <div className="w-3.5 h-3.5 border-2 border-slate-400 border-t-transparent rounded-full animate-spin pointer-events-none" />
                ) : saveSuccess ? (
                  <CheckCircle2 className="w-3.5 h-3.5 pointer-events-none" />
                ) : (
                  <Save className="w-3.5 h-3.5 pointer-events-none" />
                )}
                <span className="pointer-events-none">{saveSuccess ? 'Saved' : 'Save'}</span>
              </button>
            </>
          )}
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-10">
        {/* Main Column */}
        <div className="flex-1 min-w-0 space-y-8">
          <div 
            ref={containerRef}
            onClick={() => {
              if (!game.isBuiltIn) {
                iframeRef.current?.focus();
              }
            }}
            onMouseLeave={() => {
              if (document.pointerLockElement) {
                try { document.exitPointerLock(); } catch (e) {}
              }
              if (document.activeElement?.tagName?.toLowerCase() === 'iframe') {
                try {
                  (document.activeElement as HTMLElement)?.blur();
                  window.focus();
                } catch (e) {}
              }
            }}
            className={`relative bg-black overflow-hidden group/player transition-all duration-300 w-full ${
              game.isBuiltIn ? '' : 'cursor-pointer'
            } ${
              isFullscreen 
                ? 'w-screen h-screen rounded-none border-none' 
                : `rounded-3xl shadow-2xl shadow-[var(--accent)]/10 border border-white/10 ${
                    godModeAura ? 'ring-4 ring-amber-400/80 shadow-[0_0_60px_rgba(251,191,36,0.6)]' : ''
                  } ${
                    game.isBuiltIn
                      ? isExpanded
                        ? 'w-full min-h-[640px] h-[82vh] max-h-[92vh]'
                        : 'max-w-5xl mx-auto min-h-[620px] h-[72vh]'
                      : isExpanded
                      ? effectiveAspectRatio === 'portrait'
                        ? 'aspect-[3/4] max-w-2xl mx-auto h-[86vh] max-h-[92vh]'
                        : effectiveAspectRatio === 'square'
                        ? 'aspect-square max-w-5xl mx-auto h-[86vh] max-h-[92vh]'
                        : 'w-full h-[78vh] sm:h-[84vh] md:h-[88vh] max-h-[92vh]'
                      : effectiveAspectRatio === 'portrait'
                      ? 'aspect-[3/4] max-w-md mx-auto max-h-[70vh]'
                      : effectiveAspectRatio === 'square'
                      ? 'aspect-square max-w-2xl mx-auto max-h-[70vh]'
                      : effectiveAspectRatio === 'four-three'
                      ? 'aspect-[4/3] max-w-4xl mx-auto max-h-[70vh]'
                      : effectiveAspectRatio === 'five-four'
                      ? 'aspect-[5/4] max-w-4xl mx-auto max-h-[70vh]'
                      : 'aspect-video max-w-5xl mx-auto max-h-[70vh]'
                  }`
            }`}
          >
            {game.isBuiltIn && game.id === 'krillion-unlimited' ? (
              <KrillionGame />
            ) : (() => {
              const nativeW = game.nativeWidth || (isRuffleFlashGame ? 1000 : undefined);
              const nativeH = game.nativeHeight || (isRuffleFlashGame ? 800 : undefined);
              const hasNativeDimensions = !!(nativeW && nativeH);

              const iframeScale = hasNativeDimensions && containerWidth > 0 && containerHeight > 0
                ? Math.min(containerWidth / nativeW, containerHeight / nativeH) * globalScaleMultiplier
                : globalScaleMultiplier;

              const scaledWidth = hasNativeDimensions ? nativeW * iframeScale : 0;
              const scaledHeight = hasNativeDimensions ? nativeH * iframeScale : 0;
              
              const leftOffset = hasNativeDimensions && containerWidth > 0
                ? Math.round((containerWidth - scaledWidth) / 2)
                : 0;
                
              const topOffset = hasNativeDimensions && containerHeight > 0
                ? Math.round((containerHeight - scaledHeight) / 2)
                : 0;

              const customScale = (game.scale || 1) * globalScaleMultiplier;

              return (
                <iframe
                  key={game.id}
                  ref={iframeRef}
                  src={game.iframe}
                  scrolling="no"
                  className="w-full h-full border-none"
                  style={hasNativeDimensions ? {
                    width: `${nativeW}px`,
                    height: `${nativeH}px`,
                    transform: `scale(${iframeScale})`,
                    transformOrigin: 'top left',
                    position: 'absolute',
                    top: `${topOffset}px`,
                    left: `${leftOffset}px`,
                    border: 'none',
                    overflow: 'hidden'
                  } : { 
                    transform: customScale !== 1 ? `scale(${customScale})` : 'none',
                    transformOrigin: 'center center',
                    width: customScale !== 1 ? `${100 / customScale}%` : '100%',
                    height: customScale !== 1 ? `${100 / customScale}%` : '100%',
                    position: customScale !== 1 ? 'absolute' : 'relative',
                    left: customScale !== 1 ? '50%' : 'auto',
                    top: customScale !== 1 ? '50%' : 'auto',
                    translate: customScale !== 1 ? '-50% -50%' : 'none'
                  }}
                  title={game.title}
                  allowFullScreen
                  allow={game.allow || "autoplay; fullscreen; accelerometer; gyroscope; gamepad; pointer-lock"}
                  sandbox={game.sandbox || "allow-forms allow-modals allow-orientation-lock allow-pointer-lock allow-presentation allow-scripts allow-same-origin allow-downloads allow-popups allow-popups-to-escape-sandbox"}
                />
              );
            })()}
            
            {/* Player Container Overlay Controls - Auto-hides when moving mouse away (for iframe games) */}
            {!game.isBuiltIn && (
            <div 
              ref={fsProximityRef}
              className="absolute top-0 right-0 z-50 p-3 sm:p-4 flex items-start justify-end pointer-events-auto"
              onMouseEnter={() => {
                showFullscreenControls();
                try { window.focus(); } catch (e) {}
              }}
              onMouseMove={() => {
                showFullscreenControls();
                if (document.activeElement?.tagName?.toLowerCase() === 'iframe') {
                  try { window.focus(); } catch (e) {}
                }
              }}
              onMouseLeave={() => {
                hideFullscreenControls();
              }}
            >
              {/* Invisible proximity hover buffer expanding ~100px from top-right corner over iframe */}
              <div 
                className="absolute top-0 right-0 w-28 h-24 pointer-events-auto"
                onMouseEnter={showFullscreenControls}
                onMouseMove={showFullscreenControls}
                onMouseLeave={hideFullscreenControls}
              />

              <div 
                className={`relative flex items-center gap-2.5 transition-all duration-200 ease-out ${
                  isNearFullscreen 
                    ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
                    : 'opacity-0 -translate-y-1.5 scale-90 pointer-events-none'
                }`}
                onMouseEnter={showFullscreenControls}
                onMouseMove={showFullscreenControls}
                onMouseLeave={hideFullscreenControls}
              >
                {isFullscreen && (
                  <button
                    onClick={() => {
                      if (document.fullscreenElement) {
                        try { document.exitFullscreen().catch(() => {}); } catch (e) {}
                      }
                      triggerPanic();
                    }}
                    className="px-3.5 py-2 rounded-full bg-slate-900/90 hover:bg-red-950/90 border border-white/10 hover:border-red-500/40 text-slate-200 hover:text-red-200 text-xs font-medium backdrop-blur-xl shadow-2xl transition-all duration-200 flex items-center gap-2 cursor-pointer active:scale-95 group/panic"
                    title="Emergency Panic Redirect"
                  >
                    <ShieldAlert className="w-3.5 h-3.5 text-red-400 group-hover/panic:text-red-300 transition-colors" />
                    <span>Panic Redirect</span>
                    <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-mono text-slate-400 group-hover/panic:text-red-200 font-bold uppercase">
                      {(() => {
                        switch (settings.panicKey) {
                          case 'Backquote': return '`';
                          case 'Escape': return 'Esc';
                          case 'AltP': return 'Alt+P';
                          case 'AltZ': return 'Alt+Z';
                          default: return 'Alt+P';
                        }
                      })()}
                    </span>
                  </button>
                )}

                {!isFullscreen && (
                  <button
                    type="button"
                    draggable={false}
                    onDragStart={(e) => e.preventDefault()}
                    onPointerDown={(e) => {
                      if (e.button === 0) {
                        handleToggleExpanded(e);
                      }
                    }}
                    onClick={handleToggleExpanded}
                    className={`p-2.5 rounded-full border text-xs font-medium backdrop-blur-xl shadow-2xl transition-all duration-200 flex items-center justify-center cursor-pointer active:scale-95 select-none ${
                      isExpanded
                        ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-[var(--accent)]/20'
                        : 'bg-slate-900/90 hover:bg-slate-800 border-white/10 text-slate-300 hover:text-white'
                    }`}
                    title={isExpanded ? "Collapse Stage" : "Fill Available Space"}
                  >
                    {isExpanded ? <Shrink className="w-4 h-4 pointer-events-none" /> : <Expand className="w-4 h-4 pointer-events-none" />}
                  </button>
                )}

                <div 
                  className="hidden sm:flex items-center bg-slate-900/90 border border-white/10 rounded-full px-2 py-1 text-xs backdrop-blur-xl shadow-2xl select-none"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    onClick={() => {
                      const scales = [80, 90, 100, 110, 125];
                      const current = settings.gameScale || 100;
                      const next = scales.filter(s => s < current).pop() || 80;
                      updateSetting('gameScale', next);
                    }}
                    className="px-1.5 text-slate-400 hover:text-white font-bold cursor-pointer transition-colors"
                    title="Zoom Out"
                  >
                    -
                  </button>
                  <span className="px-1 text-[11px] font-mono text-slate-200 font-bold min-w-[34px] text-center">
                    {settings.gameScale || 100}%
                  </span>
                  <button
                    onClick={() => {
                      const scales = [80, 90, 100, 110, 125];
                      const current = settings.gameScale || 100;
                      const next = scales.find(s => s > current) || 125;
                      updateSetting('gameScale', next);
                    }}
                    className="px-1.5 text-slate-400 hover:text-white font-bold cursor-pointer transition-colors"
                    title="Zoom In"
                  >
                    +
                  </button>
                </div>

                <button 
                  onClick={toggleFullscreen}
                  className="p-2.5 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white text-xs font-medium backdrop-blur-xl shadow-2xl transition-all duration-200 flex items-center justify-center cursor-pointer active:scale-95"
                  title={isFullscreen ? "Exit Fullscreen" : "Enter Fullscreen"}
                >
                  {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
              </div>
            </div>
            )}

            {game.isBuiltIn && isFullscreen && (
              <button
                type="button"
                onClick={toggleFullscreen}
                className="absolute bottom-4 right-4 z-50 px-3.5 py-2 rounded-full bg-slate-900/90 hover:bg-slate-800 border border-white/15 text-slate-200 hover:text-white text-xs font-semibold backdrop-blur-xl shadow-2xl flex items-center gap-2 cursor-pointer"
                title="Exit Fullscreen"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span>Exit Fullscreen</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="md:col-span-2 space-y-6">
              <div className="space-y-2">
                <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-white">{game.title}</h1>
                <div className="flex gap-2 items-center flex-wrap">
                   <span className="text-xs font-bold text-[var(--accent)] uppercase tracking-wider">{game.category}</span>
                   {game.multiplayer && (
                     <>
                       <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">•</span>
                       <span className="inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                         <Users2 className="w-3.5 h-3.5" />
                         <span>{game.players || '2-Player / Multiplayer'}</span>
                       </span>
                     </>
                   )}
                   <span className="text-xs font-bold text-slate-600 uppercase tracking-wider">•</span>
                   <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Verified Nexus Content</span>
                </div>
              </div>
              <p className="text-slate-400 leading-relaxed text-lg font-medium">
                {game.description}
              </p>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-[var(--accent)]">
                  <Gamepad2 className="w-5 h-5" />
                  <h3 className="font-bold uppercase tracking-widest text-[10px]">Controls</h3>
                </div>
                <div className="text-sm text-slate-300 bg-black/40 p-4 rounded-xl leading-relaxed border border-white/5 italic">
                  {game.controls}
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-md space-y-4 shadow-xl">
                <div className="flex items-center gap-2 text-slate-400">
                  <Info className="w-5 h-5" />
                  <h3 className="font-bold uppercase tracking-widest text-[10px]">Information</h3>
                </div>
                <div className="space-y-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="opacity-50">Genre</span>
                    <span className="text-white px-2 py-1 bg-[var(--accent)]/20 rounded-md border border-[var(--accent)]/30">{game.category}</span>
                  </div>
                  {game.multiplayer && (
                    <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                      <span className="opacity-50">Players</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                        <Users2 className="w-3 h-3" />
                        <span>{game.players || '2 Players / Co-op'}</span>
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center bg-white/5 p-2 rounded-lg">
                    <span className="opacity-50">Performance</span>
                    <span className="text-green-400">Verified</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Column */}
        <aside className="w-full xl:w-[320px] shrink-0">
          <div className="sticky top-8 space-y-4">
            <div className="px-1 mb-4">
              <h3 className="text-xl font-bold text-white tracking-tight">Play next</h3>
            </div>
            
            <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-1 no-scrollbar">
              {relatedGames.map((relatedGame) => (
                <Link 
                  key={relatedGame.id} 
                  to={`/play/${relatedGame.id}`}
                  onClick={() => {
                    if (document.activeElement?.tagName?.toLowerCase() === 'iframe') {
                      try { (document.activeElement as HTMLElement)?.blur(); window.focus(); } catch (e) {}
                    }
                  }}
                  className="group relative aspect-[800/517] rounded-xl overflow-hidden bg-slate-900 border border-white/5 transition-all duration-300 hover:scale-[1.02] hover:z-10 hover:shadow-2xl hover:shadow-black/50 cursor-pointer"
                  title={relatedGame.title}
                >
                  <div 
                    className="w-full h-full flex items-center justify-center transition-all duration-500 group-hover:scale-105 group-hover:brightness-125"
                    style={{ backgroundColor: relatedGame.color }}
                  >
                    {relatedGame.thumbnail ? (
                      <img 
                        src={relatedGame.thumbnail} 
                        alt={relatedGame.title}
                        className="absolute inset-0 w-full h-full object-cover"
                        loading="lazy"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <span className="text-2xl font-black text-white/20 select-none transition-opacity group-hover:opacity-40">
                        {relatedGame.title.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>

                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 pointer-events-none bg-gradient-to-r from-transparent via-white/30 to-transparent -translate-x-[200%] group-hover:translate-x-[200%] transition-transform duration-1000 ease-in-out z-10" />
                  
                  <div className="absolute top-1.5 left-1.5 flex items-center gap-1 z-20 transition-transform group-hover:scale-110">
                    <div className="w-5 h-5 rounded-md bg-white border border-slate-200 flex items-center justify-center shadow-md">
                      <Gamepad2 className="w-3 h-3 text-slate-800" />
                    </div>
                    {relatedGame.featured && (
                      <div className="px-1.5 py-0.5 rounded-md bg-yellow-400 text-[8px] font-black text-slate-900 uppercase shadow-md">
                        Top
                      </div>
                    )}
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end">
                    <span className="text-[10px] font-bold text-white leading-tight truncate w-full shadow-sm">
                      {relatedGame.title}
                    </span>
                  </div>
                </Link>
              ))}
            </div>

          </div>
        </aside>
      </div>
    </div>
  );
};

