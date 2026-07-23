import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Timer, Play, Pause, RotateCcw, Coffee, Target, Settings } from 'lucide-react';

const Pomodoro = () => {
  const [mode, setMode] = useState<'work' | 'break' | 'longBreak'>('work');
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [sessions, setSessions] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [settings, setSettings] = useState({
    work: 25,
    break: 5,
    longBreak: 15,
  });
  
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const modes = {
    work: { label: 'عمل', color: 'text-destructive', bg: 'bg-destructive/20', time: settings.work },
    break: { label: 'استراحة', color: 'text-neon-green', bg: 'bg-neon-green/20', time: settings.break },
    longBreak: { label: 'استراحة طويلة', color: 'text-neon-blue', bg: 'bg-neon-blue/20', time: settings.longBreak },
  };
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((t) => t - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      // Play notification sound
      try {
        const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        oscillator.frequency.value = 800;
        oscillator.start();
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        setTimeout(() => oscillator.stop(), 500);
      } catch {}
      
      if (mode === 'work') {
        setSessions((s) => s + 1);
        if ((sessions + 1) % 4 === 0) {
          setMode('longBreak');
          setTimeLeft(settings.longBreak * 60);
        } else {
          setMode('break');
          setTimeLeft(settings.break * 60);
        }
      } else {
        setMode('work');
        setTimeLeft(settings.work * 60);
      }
      setIsRunning(false);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, mode, sessions, settings]);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };
  
  const reset = () => {
    setIsRunning(false);
    setTimeLeft(modes[mode].time * 60);
  };
  
  const switchMode = (newMode: typeof mode) => {
    setMode(newMode);
    setTimeLeft(modes[newMode].time * 60);
    setIsRunning(false);
  };
  
  const progress = ((modes[mode].time * 60 - timeLeft) / (modes[mode].time * 60)) * 100;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-orbitron text-lg text-primary flex items-center gap-2">
          <Timer className="w-5 h-5" />
          تقنية بومودورو
        </h3>
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowSettings(!showSettings)}
          className="p-2 rounded-lg bg-muted/30"
        >
          <Settings className="w-4 h-4" />
        </motion.button>
      </div>
      
      {showSettings ? (
        <div className="space-y-3">
          {Object.entries(settings).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between">
              <span className="text-sm">{modes[key as keyof typeof modes]?.label || key}</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setSettings({ ...settings, [key]: Math.max(1, value - 5) })}
                  className="w-8 h-8 rounded bg-muted/30 flex items-center justify-center"
                >
                  -
                </button>
                <span className="font-mono w-8 text-center">{value}</span>
                <button
                  onClick={() => setSettings({ ...settings, [key]: Math.min(60, value + 5) })}
                  className="w-8 h-8 rounded bg-muted/30 flex items-center justify-center"
                >
                  +
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <>
          <div className="flex gap-2 mb-4">
            {(Object.keys(modes) as Array<keyof typeof modes>).map((m) => (
              <motion.button
                key={m}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => switchMode(m)}
                className={`flex-1 py-2 rounded-lg text-sm flex items-center justify-center gap-1 ${
                  mode === m ? `${modes[m].bg} ${modes[m].color}` : 'bg-muted/30'
                }`}
              >
                {m === 'work' ? <Target className="w-3 h-3" /> : <Coffee className="w-3 h-3" />}
                {modes[m].label}
              </motion.button>
            ))}
          </div>
          
          <div className="relative mb-6">
            <svg className="w-40 h-40 mx-auto -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke="hsl(var(--muted))"
                strokeWidth="8"
              />
              <motion.circle
                cx="80"
                cy="80"
                r="70"
                fill="none"
                stroke={mode === 'work' ? 'hsl(var(--destructive))' : mode === 'break' ? 'hsl(var(--neon-green))' : 'hsl(var(--neon-blue))'}
                strokeWidth="8"
                strokeDasharray={440}
                strokeDashoffset={440 - (440 * progress) / 100}
                strokeLinecap="round"
                initial={{ strokeDashoffset: 440 }}
                animate={{ strokeDashoffset: 440 - (440 * progress) / 100 }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`font-mono text-4xl font-bold ${modes[mode].color}`}>
                {formatTime(timeLeft)}
              </span>
              <span className="text-sm text-muted-foreground">{modes[mode].label}</span>
            </div>
          </div>
          
          <div className="flex justify-center gap-4 mb-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsRunning(!isRunning)}
              className={`p-4 rounded-full ${isRunning ? 'bg-destructive' : 'bg-primary'} text-primary-foreground`}
            >
              {isRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={reset}
              className="p-4 rounded-full bg-muted/30"
            >
              <RotateCcw className="w-6 h-6" />
            </motion.button>
          </div>
          
          <div className="text-center">
            <span className="text-sm text-muted-foreground">
              الجلسات المكتملة: <span className="text-primary font-bold">{sessions}</span>
            </span>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default Pomodoro;
