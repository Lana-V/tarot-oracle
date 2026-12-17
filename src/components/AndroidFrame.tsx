import React, { useState, useEffect } from 'react';
import { Wifi, BatteryMedium, Volume2, VolumeX, History, Sparkles, Smartphone, Maximize2 } from 'lucide-react';
import { sound } from '../utils/audio';

interface AndroidFrameProps {
  children: React.ReactNode;
  activeScreen: string;
  onOpenHistory: () => void;
  onGoHome: () => void;
  historyCount: number;
}

export const AndroidFrame: React.FC<AndroidFrameProps> = ({
  children,
  activeScreen,
  onOpenHistory,
  onGoHome,
  historyCount,
}) => {
  const [time, setTime] = useState('12:00');
  const [isMuted, setIsMuted] = useState(sound.getMuted());
  const [isFramed, setIsFramed] = useState(true);

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleToggleMute = () => {
    const newMuted = sound.toggleMute();
    setIsMuted(newMuted);
    if (!newMuted) {
      sound.playTap();
    }
  };

  return (
    <div className="min-h-screen bg-[#06070a] text-slate-100 flex flex-col items-center justify-center p-0 sm:p-4 md:p-6 transition-colors selection:bg-amber-500/20">
      {/* Frame / Fullscreen switcher for desktop devices */}
      <div className="hidden sm:flex items-center justify-between w-full max-w-[430px] mb-3 px-2 text-xs text-amber-300/60 font-medium">
        <div className="flex items-center gap-1.5">
          <Smartphone className="w-3.5 h-3.5 text-amber-400" />
          <span>Android Mobile Preview</span>
        </div>
        <button
          id="toggle-frame-btn"
          onClick={() => setIsFramed(!isFramed)}
          className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-[#131520] hover:bg-[#1c1f30] text-amber-300/80 hover:text-amber-200 transition-colors border border-amber-500/20"
          title="Перемкнути вигляд"
        >
          <Maximize2 className="w-3 h-3" />
          <span>{isFramed ? 'Повний екран' : 'Вигляд смартфона'}</span>
        </button>
      </div>

      {/* Android Device Mockup / Outer boundary */}
      <div
        className={`w-full transition-all duration-300 flex flex-col bg-[#0b0d14] relative overflow-hidden ${
          isFramed
            ? 'sm:max-w-[420px] sm:h-[860px] sm:max-h-[92vh] sm:rounded-[44px] sm:border-[8px] sm:border-[#1e2233] sm:shadow-[0_25px_70px_rgba(0,0,0,0.85),0_0_40px_rgba(212,175,55,0.08)]'
            : 'max-w-xl min-h-screen sm:rounded-2xl sm:border border-amber-500/20 shadow-2xl'
        }`}
      >
        {/* Android Status Bar */}
        <div className="w-full pt-2.5 px-6 pb-2 flex items-center justify-between text-xs text-slate-300 select-none z-30 bg-[#0b0d14]/90 backdrop-blur-md">
          {/* Clock */}
          <span className="font-semibold tracking-tight text-[13px]">{time}</span>

          {/* Center Punch-hole Camera */}
          <div className="w-3.5 h-3.5 rounded-full bg-[#040508] border border-slate-700/50 shadow-inner flex items-center justify-center">
            <div className="w-1.5 h-1.5 rounded-full bg-[#0a1020]" />
          </div>

          {/* Android Status Icons */}
          <div className="flex items-center gap-2 text-slate-400">
            <Wifi className="w-3.5 h-3.5" />
            <div className="flex items-center gap-0.5 text-[11px] font-medium text-slate-300">
              <BatteryMedium className="w-4 h-4 text-emerald-400" />
              <span>88%</span>
            </div>
          </div>
        </div>

        {/* Top App Header Bar */}
        <div className="w-full px-5 py-2.5 flex items-center justify-between border-b border-amber-500/15 bg-[#0e101a]/95 backdrop-blur-md z-20">
          <button
            id="app-header-home-btn"
            onClick={() => {
              sound.playTap();
              onGoHome();
            }}
            className="flex items-center gap-2 text-left group"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-700/30 border border-amber-400/40 flex items-center justify-center shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-300 group-hover:rotate-12 transition-transform" />
            </div>
            <div>
              <div className="text-xs uppercase tracking-widest text-amber-400/70 font-semibold leading-tight">
                Оракул
              </div>
              <div className="font-cinzel font-bold text-sm tracking-wide text-amber-100 leading-tight">
                Таро Так / Ні
              </div>
            </div>
          </button>

          {/* Action buttons: Sound & History */}
          <div className="flex items-center gap-1.5">
            <button
              id="sound-toggle-btn"
              onClick={handleToggleMute}
              className={`p-2 rounded-full border transition-all ${
                isMuted
                  ? 'border-slate-700 text-slate-400 bg-slate-800/40 hover:text-slate-200'
                  : 'border-amber-400/30 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20'
              }`}
              title={isMuted ? 'Увімкнути звук' : 'Вимкнути звук'}
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              id="history-drawer-toggle-btn"
              onClick={() => {
                sound.playTap();
                onOpenHistory();
              }}
              className={`p-2 rounded-full border transition-all relative ${
                activeScreen === 'history'
                  ? 'border-amber-400 bg-amber-500/20 text-amber-200 shadow-[0_0_12px_rgba(212,175,55,0.3)]'
                  : 'border-amber-500/30 text-amber-300 bg-amber-500/10 hover:bg-amber-500/20'
              }`}
              title="Історія розкладів"
            >
              <History className="w-4 h-4" />
              {historyCount > 0 && (
                <span className="absolute -top-1 -right-1 px-1.5 py-0.2 bg-amber-500 text-[#090a10] text-[9px] font-bold rounded-full border border-[#090a10] shadow-sm">
                  {historyCount > 99 ? '99+' : historyCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* App Main Content Area */}
        <div className="flex-1 flex flex-col overflow-y-auto relative z-10 scrollbar-none">
          {children}
        </div>

        {/* Android Bottom Navigation Pill */}
        <div className="w-full py-2 flex items-center justify-center bg-[#0b0d14] border-t border-slate-800/60 select-none z-20">
          <button
            id="android-home-pill"
            onClick={() => {
              sound.playTap();
              onGoHome();
            }}
            className="w-32 h-1 rounded-full bg-slate-600 hover:bg-amber-400/80 transition-colors"
            title="Головний екран"
          />
        </div>
      </div>
    </div>
  );
};
