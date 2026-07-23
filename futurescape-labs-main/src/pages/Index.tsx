import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform, useSpring } from 'framer-motion';
import {
  Clock, Calculator, Palette, Paintbrush, StickyNote, Music, Timer,
  Gamepad2, Cloud, Terminal, Cpu, Wifi, Battery, Volume2, VolumeX,
  Sun, Moon, Zap, Rocket, Star, Heart, ThumbsUp, Send, Search,
  Settings, Menu, X, ChevronDown, ChevronUp, ChevronLeft, ChevronRight,
  Plus, Minus, Divide, Equal, Delete, RotateCcw, Play, Pause, Square,
  SkipBack, SkipForward, Shuffle, Repeat, Maximize, Minimize, Copy,
  Download, Upload, Share, Edit, Trash, Save, Check, AlertCircle,
  Info, HelpCircle, Eye, EyeOff, Lock, Unlock, Key, User, Users,
  Mail, Phone, MapPin, Calendar, Tag, Bookmark, Flag, Award, Target,
  TrendingUp, TrendingDown, BarChart2, PieChart, Activity, Layers,
  Grid, List, Filter, RefreshCw, Loader, Power, Code, Database,
  Globe, Link, ExternalLink, Image, Video, Mic, Camera, Sparkles,
  Wand2, Compass, Map, Navigation, Home, Building, Car, Plane,
  Ship, Bike, Footprints, Mountain, Trees, Waves, Wind, Snowflake,
  Flame, Droplet, Umbrella, Rainbow, Thermometer, Gauge, Ruler,
  Scale, Scissors, Wrench, Hammer, Lightbulb, Monitor, Smartphone,
  Tablet, Watch, Headphones, Speaker, Tv, Radio, Printer, QrCode,
  Fingerprint, Shield, ShieldCheck, Atom, Dna, Brain, Bot, Ghost,
  Skull, Crown, Diamond, Gift, PartyPopper, Cake, Coffee, Pizza,
  Apple, Banana, Cherry, Grape, Carrot, Salad, IceCream, Cookie
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';
import { Progress } from '@/components/ui/progress';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// New Tools Imports
import CurrencyConverterTool from '@/components/tools/CurrencyConverter';
import CountdownTimerTool from '@/components/tools/CountdownTimer';
import BMICalculatorTool from '@/components/tools/BMICalculator';
import MorseCodeTool from '@/components/tools/MorseCode';
import JsonFormatterTool from '@/components/tools/JsonFormatter';
import Base64ToolComponent from '@/components/tools/Base64Tool';
import RegexTesterTool from '@/components/tools/RegexTester';
import GradientGeneratorTool from '@/components/tools/GradientGenerator';
import LoremGeneratorTool from '@/components/tools/LoremGenerator';
import MarkdownPreviewTool from '@/components/tools/MarkdownPreview';
import HashGeneratorTool from '@/components/tools/HashGenerator';
import ImageFiltersTool from '@/components/tools/ImageFilters';
import PomodoroTool from '@/components/tools/Pomodoro';
import RandomPickerTool from '@/components/tools/RandomPicker';
import EmojiPickerTool from '@/components/tools/EmojiPicker';
import ScreenRecorderTool from '@/components/tools/ScreenRecorder';
import DiceRollerTool from '@/components/tools/DiceRoller';
import AgeCalculatorTool from '@/components/tools/AgeCalculator';

// ==================== PARTICLES BACKGROUND ====================
const ParticlesBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      alpha: number;
    }> = [];
    
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resize();
    window.addEventListener('resize', resize);
    
    const colors = ['#00ffff', '#bf00ff', '#ff0080', '#00ff88'];
    
    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 3 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        alpha: Math.random() * 0.5 + 0.2,
      });
    }
    
    const animate = () => {
      ctx.fillStyle = 'rgba(8, 10, 18, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, i) => {
        p.x += p.vx;
        p.y += p.vy;
        
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
        
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        
        // Connect nearby particles
        particles.slice(i + 1).forEach((p2) => {
          const dx = p.x - p2.x;
          const dy = p.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          if (dist < 100) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = p.color;
            ctx.globalAlpha = (1 - dist / 100) * 0.2;
            ctx.stroke();
          }
        });
      });
      
      ctx.globalAlpha = 1;
      requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => window.removeEventListener('resize', resize);
  }, []);
  
  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  );
};

// ==================== FLOATING ORBS ====================
const FloatingOrbs = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full blur-3xl opacity-20"
          style={{
            width: `${150 + i * 50}px`,
            height: `${150 + i * 50}px`,
            background: `radial-gradient(circle, ${
              ['hsl(180, 100%, 50%)', 'hsl(280, 100%, 60%)', 'hsl(320, 100%, 60%)', 'hsl(150, 100%, 50%)', 'hsl(30, 100%, 55%)', 'hsl(210, 100%, 60%)'][i]
            } 0%, transparent 70%)`,
          }}
          animate={{
            x: [
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth,
              Math.random() * window.innerWidth,
            ],
            y: [
              Math.random() * window.innerHeight,
              Math.random() * window.innerHeight,
              Math.random() * window.innerHeight,
            ],
          }}
          transition={{
            duration: 20 + i * 5,
            repeat: Infinity,
            repeatType: 'reverse',
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
};

// ==================== CYBER GRID ====================
const CyberGrid = () => {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <div className="absolute inset-0 cyber-grid opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 to-background" />
    </div>
  );
};

// ==================== NAVBAR ====================
const Navbar = ({ activeSection, setActiveSection }: { activeSection: string; setActiveSection: (s: string) => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  const sections = [
    { id: 'hero', label: 'الرئيسية', icon: Home },
    { id: 'tools', label: 'الأدوات', icon: Wrench },
    { id: 'games', label: 'الألعاب', icon: Gamepad2 },
    { id: 'creative', label: 'الإبداع', icon: Paintbrush },
    { id: 'productivity', label: 'الإنتاجية', icon: Target },
    { id: 'data', label: 'البيانات', icon: BarChart2 },
    { id: 'ai', label: 'الذكاء الاصطناعي', icon: Brain },
    { id: 'social', label: 'التواصل', icon: Users },
  ];
  
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'glass-strong neon-glow-cyan' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3"
          >
            <div className="relative">
              <Atom className="w-8 h-8 md:w-10 md:h-10 text-primary animate-spin-slow" />
              <div className="absolute inset-0 blur-lg bg-primary/50" />
            </div>
            <span className="text-xl md:text-2xl font-orbitron font-bold text-gradient-cyber">
              FUTURE X
            </span>
          </motion.div>
          
          <div className="hidden lg:flex items-center gap-1">
            {sections.map((section) => (
              <motion.button
                key={section.id}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveSection(section.id)}
                className={`px-4 py-2 rounded-lg font-rajdhani font-medium transition-all flex items-center gap-2 ${
                  activeSection === section.id
                    ? 'bg-primary/20 text-primary neon-glow-cyan'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }`}
              >
                <section.icon className="w-4 h-4" />
                <span className="hidden xl:inline">{section.label}</span>
              </motion.button>
            ))}
          </div>
          
          <div className="flex items-center gap-4">
            <motion.div whileHover={{ scale: 1.1 }} className="hidden md:flex items-center gap-2 glass px-3 py-1.5 rounded-full">
              <Wifi className="w-4 h-4 text-neon-green" />
              <Battery className="w-4 h-4 text-primary" />
              <Volume2 className="w-4 h-4 text-neon-purple" />
            </motion.div>
            
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </div>
      
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden glass-strong"
          >
            <div className="container mx-auto px-4 py-4 grid grid-cols-2 gap-2">
              {sections.map((section) => (
                <motion.button
                  key={section.id}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    setActiveSection(section.id);
                    setIsOpen(false);
                  }}
                  className={`p-3 rounded-lg font-rajdhani flex items-center gap-2 ${
                    activeSection === section.id
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted/30 text-muted-foreground'
                  }`}
                >
                  <section.icon className="w-5 h-5" />
                  {section.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

// ==================== HERO SECTION ====================
const HeroSection = () => {
  const [typedText, setTypedText] = useState('');
  const fullText = 'مرحباً بك في المستقبل';
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const rotateX = useTransform(mouseY, [-300, 300], [15, -15]);
  const rotateY = useTransform(mouseX, [-300, 300], [-15, 15]);
  
  const springConfig = { stiffness: 100, damping: 30 };
  const rotateXSpring = useSpring(rotateX, springConfig);
  const rotateYSpring = useSpring(rotateY, springConfig);
  
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);
  
  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(e.clientX - centerX);
    mouseY.set(e.clientY - centerY);
  };
  
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      <div className="container mx-auto px-4 text-center relative z-10">
        <motion.div
          style={{ rotateX: rotateXSpring, rotateY: rotateYSpring }}
          className="perspective-1000"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: 'easeOut' }}
            className="mb-8"
          >
            <div className="relative inline-block">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-20 md:-inset-32 opacity-30"
              >
                <div className="w-full h-full rounded-full border-2 border-dashed border-primary" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-12 md:-inset-24 opacity-40"
              >
                <div className="w-full h-full rounded-full border border-neon-purple" />
              </motion.div>
              <Rocket className="w-24 h-24 md:w-40 md:h-40 text-primary float" />
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-4xl md:text-6xl lg:text-8xl font-orbitron font-bold mb-6"
          >
            <span className="text-gradient-cyber">{typedText}</span>
            <span className="typing-cursor text-primary" />
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto mb-10 font-rajdhani"
          >
            اكتشف موقعاً مليئاً بالأدوات المتقدمة والتصميم المستقبلي
            <br />
            كل ما تحتاجه من الفرونت إند في مكان واحد
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: '0 0 40px hsl(180 100% 50% / 0.5)' }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-orbitron font-bold text-lg flex items-center gap-3 neon-glow-cyan"
            >
              <Sparkles className="w-5 h-5" />
              ابدأ الاستكشاف
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-4 rounded-xl glass neon-border font-orbitron font-bold text-lg flex items-center gap-3"
            >
              <Play className="w-5 h-5" />
              شاهد العرض
            </motion.button>
          </motion.div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-muted-foreground"
          >
            <span className="text-sm font-rajdhani">اسحب للأسفل</span>
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </motion.div>
      </div>
      
      {/* Decorative elements */}
      <div className="absolute top-1/4 left-10 hidden md:block">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
        >
          <Diamond className="w-12 h-12 text-neon-pink opacity-50" />
        </motion.div>
      </div>
      <div className="absolute top-1/3 right-10 hidden md:block">
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <Star className="w-10 h-10 text-neon-purple opacity-50" />
        </motion.div>
      </div>
      <div className="absolute bottom-1/4 left-20 hidden lg:block">
        <motion.div
          animate={{ x: [0, 15, 0] }}
          transition={{ duration: 6, repeat: Infinity }}
        >
          <Atom className="w-16 h-16 text-primary opacity-30 animate-spin-slow" />
        </motion.div>
      </div>
    </section>
  );
};

// ==================== DIGITAL CLOCK ====================
const DigitalClock = () => {
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(true);
  
  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  
  const formatTime = (date: Date) => {
    if (is24Hour) {
      return date.toLocaleTimeString('ar-EG', { hour12: false });
    }
    return date.toLocaleTimeString('ar-EG', { hour12: true });
  };
  
  const hours = time.getHours();
  const minutes = time.getMinutes();
  const seconds = time.getSeconds();
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6 hologram-effect"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-orbitron text-lg text-primary flex items-center gap-2">
          <Clock className="w-5 h-5" />
          الساعة الرقمية
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">24h</span>
          <Switch checked={is24Hour} onCheckedChange={setIs24Hour} />
        </div>
      </div>
      
      <div className="text-center">
        <div className="font-mono text-5xl md:text-7xl font-bold text-gradient-neon mb-4">
          {String(hours).padStart(2, '0')}:
          {String(minutes).padStart(2, '0')}:
          <span className="text-neon-pink">{String(seconds).padStart(2, '0')}</span>
        </div>
        
        <div className="text-muted-foreground font-rajdhani">
          {time.toLocaleDateString('ar-EG', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>
        
        <div className="flex justify-center gap-4 mt-6">
          {[
            { label: 'ساعة', value: hours, max: 24 },
            { label: 'دقيقة', value: minutes, max: 60 },
            { label: 'ثانية', value: seconds, max: 60 },
          ].map((item) => (
            <div key={item.label} className="text-center">
              <div className="relative w-16 h-16">
                <svg className="w-full h-full -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="hsl(var(--muted))"
                    strokeWidth="4"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="4"
                    strokeDasharray={`${(item.value / item.max) * 176} 176`}
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold">
                  {item.value}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ==================== CALCULATOR ====================
const FuturisticCalculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operation, setOperation] = useState<string | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);
  const [history, setHistory] = useState<string[]>([]);
  
  const inputDigit = (digit: string) => {
    if (waitingForOperand) {
      setDisplay(digit);
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? digit : display + digit);
    }
  };
  
  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (!display.includes('.')) {
      setDisplay(display + '.');
    }
  };
  
  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };
  
  const performOperation = (nextOperation: string) => {
    const inputValue = parseFloat(display);
    
    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      let result = 0;
      
      switch (operation) {
        case '+': result = currentValue + inputValue; break;
        case '-': result = currentValue - inputValue; break;
        case '×': result = currentValue * inputValue; break;
        case '÷': result = inputValue !== 0 ? currentValue / inputValue : 0; break;
        case '%': result = currentValue % inputValue; break;
        default: result = inputValue;
      }
      
      setHistory([...history.slice(-4), `${currentValue} ${operation} ${inputValue} = ${result}`]);
      setDisplay(String(result));
      setPreviousValue(result);
    }
    
    setWaitingForOperand(true);
    setOperation(nextOperation);
  };
  
  const calculate = () => {
    if (!operation || previousValue === null) return;
    performOperation('=');
    setOperation(null);
    setPreviousValue(null);
  };
  
  const buttons = [
    { label: 'C', action: clear, className: 'bg-destructive/20 text-destructive hover:bg-destructive/30' },
    { label: '±', action: () => setDisplay(String(-parseFloat(display))), className: 'bg-muted/50 text-foreground' },
    { label: '%', action: () => performOperation('%'), className: 'bg-muted/50 text-foreground' },
    { label: '÷', action: () => performOperation('÷'), className: 'bg-neon-orange/20 text-neon-orange' },
    { label: '7', action: () => inputDigit('7') },
    { label: '8', action: () => inputDigit('8') },
    { label: '9', action: () => inputDigit('9') },
    { label: '×', action: () => performOperation('×'), className: 'bg-neon-orange/20 text-neon-orange' },
    { label: '4', action: () => inputDigit('4') },
    { label: '5', action: () => inputDigit('5') },
    { label: '6', action: () => inputDigit('6') },
    { label: '-', action: () => performOperation('-'), className: 'bg-neon-orange/20 text-neon-orange' },
    { label: '1', action: () => inputDigit('1') },
    { label: '2', action: () => inputDigit('2') },
    { label: '3', action: () => inputDigit('3') },
    { label: '+', action: () => performOperation('+'), className: 'bg-neon-orange/20 text-neon-orange' },
    { label: '0', action: () => inputDigit('0'), className: 'col-span-2' },
    { label: '.', action: inputDecimal },
    { label: '=', action: calculate, className: 'bg-primary text-primary-foreground' },
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Calculator className="w-5 h-5" />
        الآلة الحاسبة
      </h3>
      
      <div className="bg-space-dark rounded-xl p-4 mb-4">
        {history.length > 0 && (
          <div className="text-xs text-muted-foreground text-right mb-2 max-h-12 overflow-y-auto font-mono">
            {history.map((h, i) => (
              <div key={i}>{h}</div>
            ))}
          </div>
        )}
        <div className="text-right font-mono text-3xl md:text-4xl text-foreground truncate">
          {display}
        </div>
        {operation && (
          <div className="text-right text-sm text-neon-orange mt-1">
            {previousValue} {operation}
          </div>
        )}
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        {buttons.map((btn, i) => (
          <motion.button
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={btn.action}
            className={`p-4 rounded-xl font-mono text-xl font-bold transition-all ${
              btn.className || 'bg-muted/30 hover:bg-muted/50 text-foreground'
            }`}
          >
            {btn.label}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

// ==================== COLOR PICKER ====================
const ColorPicker = () => {
  const [hue, setHue] = useState(180);
  const [saturation, setSaturation] = useState(100);
  const [lightness, setLightness] = useState(50);
  const [alpha, setAlpha] = useState(100);
  const [savedColors, setSavedColors] = useState<string[]>([
    'hsl(180, 100%, 50%)',
    'hsl(280, 100%, 60%)',
    'hsl(320, 100%, 60%)',
  ]);
  
  const currentColor = `hsla(${hue}, ${saturation}%, ${lightness}%, ${alpha / 100})`;
  const hexColor = hslToHex(hue, saturation, lightness);
  const rgbColor = hslToRgb(hue, saturation, lightness);
  
  function hslToHex(h: number, s: number, l: number) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }
  
  function hslToRgb(h: number, s: number, l: number) {
    s /= 100;
    l /= 100;
    const a = s * Math.min(l, 1 - l);
    const f = (n: number) => {
      const k = (n + h / 30) % 12;
      return Math.round(255 * (l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1)));
    };
    return `rgb(${f(0)}, ${f(8)}, ${f(4)})`;
  }
  
  const saveColor = () => {
    if (!savedColors.includes(currentColor)) {
      setSavedColors([currentColor, ...savedColors.slice(0, 7)]);
    }
  };
  
  const copyColor = (format: string) => {
    let color = '';
    switch (format) {
      case 'hsl': color = currentColor; break;
      case 'hex': color = hexColor; break;
      case 'rgb': color = rgbColor; break;
    }
    navigator.clipboard.writeText(color);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Palette className="w-5 h-5" />
        منشئ الألوان
      </h3>
      
      <div
        className="w-full h-32 rounded-xl mb-6 relative overflow-hidden"
        style={{ background: currentColor }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={saveColor}
            className="glass px-4 py-2 rounded-lg flex items-center gap-2"
          >
            <Heart className="w-4 h-4" />
            حفظ
          </motion.button>
        </div>
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Hue</span>
            <span className="font-mono">{hue}°</span>
          </div>
          <div
            className="h-4 rounded-full"
            style={{ background: 'linear-gradient(to right, #ff0000, #ffff00, #00ff00, #00ffff, #0000ff, #ff00ff, #ff0000)' }}
          >
            <Slider
              value={[hue]}
              max={360}
              step={1}
              onValueChange={(v) => setHue(v[0])}
              className="relative"
            />
          </div>
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Saturation</span>
            <span className="font-mono">{saturation}%</span>
          </div>
          <Slider
            value={[saturation]}
            max={100}
            step={1}
            onValueChange={(v) => setSaturation(v[0])}
          />
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Lightness</span>
            <span className="font-mono">{lightness}%</span>
          </div>
          <Slider
            value={[lightness]}
            max={100}
            step={1}
            onValueChange={(v) => setLightness(v[0])}
          />
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-muted-foreground">Alpha</span>
            <span className="font-mono">{alpha}%</span>
          </div>
          <Slider
            value={[alpha]}
            max={100}
            step={1}
            onValueChange={(v) => setAlpha(v[0])}
          />
        </div>
      </div>
      
      <div className="grid grid-cols-3 gap-2 mt-4">
        {[
          { label: 'HSL', value: currentColor, format: 'hsl' },
          { label: 'HEX', value: hexColor, format: 'hex' },
          { label: 'RGB', value: rgbColor, format: 'rgb' },
        ].map((item) => (
          <motion.button
            key={item.format}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => copyColor(item.format)}
            className="bg-muted/30 rounded-lg p-2 text-center group"
          >
            <div className="text-xs text-muted-foreground mb-1">{item.label}</div>
            <div className="text-xs font-mono truncate flex items-center justify-center gap-1">
              {item.value.slice(0, 15)}...
              <Copy className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </motion.button>
        ))}
      </div>
      
      <div className="mt-4">
        <div className="text-sm text-muted-foreground mb-2">الألوان المحفوظة</div>
        <div className="flex gap-2 flex-wrap">
          {savedColors.map((color, i) => (
            <motion.button
              key={i}
              whileHover={{ scale: 1.1 }}
              className="w-8 h-8 rounded-lg border border-border"
              style={{ background: color }}
              onClick={() => {
                const match = color.match(/hsla?\((\d+),\s*(\d+)%,\s*(\d+)%/);
                if (match) {
                  setHue(parseInt(match[1]));
                  setSaturation(parseInt(match[2]));
                  setLightness(parseInt(match[3]));
                }
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ==================== DRAWING CANVAS ====================
const DrawingCanvas = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [color, setColor] = useState('#00ffff');
  const [brushSize, setBrushSize] = useState(5);
  const [tool, setTool] = useState<'brush' | 'eraser'>('brush');
  const lastPos = useRef<{ x: number; y: number } | null>(null);
  
  const getContext = () => canvasRef.current?.getContext('2d');
  
  const startDrawing = (e: React.MouseEvent | React.TouchEvent) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    setIsDrawing(true);
    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    lastPos.current = { x, y };
  };
  
  const draw = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDrawing || !lastPos.current) return;
    
    const canvas = canvasRef.current;
    const ctx = getContext();
    if (!canvas || !ctx) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = 'touches' in e ? e.touches[0].clientX - rect.left : e.clientX - rect.left;
    const y = 'touches' in e ? e.touches[0].clientY - rect.top : e.clientY - rect.top;
    
    ctx.beginPath();
    ctx.moveTo(lastPos.current.x, lastPos.current.y);
    ctx.lineTo(x, y);
    ctx.strokeStyle = tool === 'eraser' ? '#0a0c12' : color;
    ctx.lineWidth = brushSize;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();
    
    lastPos.current = { x, y };
  };
  
  const stopDrawing = () => {
    setIsDrawing(false);
    lastPos.current = null;
  };
  
  const clearCanvas = () => {
    const ctx = getContext();
    const canvas = canvasRef.current;
    if (ctx && canvas) {
      ctx.fillStyle = '#0a0c12';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
  };
  
  const downloadCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'drawing.png';
    link.href = canvas.toDataURL();
    link.click();
  };
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      canvas.width = canvas.offsetWidth;
      canvas.height = 300;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.fillStyle = '#0a0c12';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
    }
  }, []);
  
  const colors = ['#00ffff', '#bf00ff', '#ff0080', '#00ff88', '#ff8c00', '#ffffff'];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Paintbrush className="w-5 h-5" />
        لوحة الرسم
      </h3>
      
      <canvas
        ref={canvasRef}
        className="w-full rounded-xl cursor-crosshair touch-none"
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
      
      <div className="mt-4 space-y-4">
        <div className="flex items-center gap-4">
          <div className="flex gap-2">
            {colors.map((c) => (
              <motion.button
                key={c}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setColor(c)}
                className={`w-8 h-8 rounded-full border-2 ${
                  color === c ? 'border-foreground' : 'border-transparent'
                }`}
                style={{ background: c }}
              />
            ))}
          </div>
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-8 h-8 rounded cursor-pointer"
          />
        </div>
        
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">الحجم:</span>
          <Slider
            value={[brushSize]}
            min={1}
            max={50}
            step={1}
            onValueChange={(v) => setBrushSize(v[0])}
            className="flex-1"
          />
          <span className="text-sm font-mono w-8">{brushSize}</span>
        </div>
        
        <div className="flex gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTool('brush')}
            className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 ${
              tool === 'brush' ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            <Paintbrush className="w-4 h-4" />
            فرشاة
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setTool('eraser')}
            className={`flex-1 py-2 rounded-lg flex items-center justify-center gap-2 ${
              tool === 'eraser' ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            <Delete className="w-4 h-4" />
            ممحاة
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={clearCanvas}
            className="py-2 px-4 rounded-lg bg-destructive/20 text-destructive"
          >
            <Trash className="w-4 h-4" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={downloadCanvas}
            className="py-2 px-4 rounded-lg bg-neon-green/20 text-neon-green"
          >
            <Download className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// ==================== NOTES APP ====================
const NotesApp = () => {
  const [notes, setNotes] = useState<Array<{ id: number; title: string; content: string; color: string; date: Date }>>([
    { id: 1, title: 'مرحباً!', content: 'هذه أول ملاحظة لك', color: '#00ffff', date: new Date() },
  ]);
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const [editMode, setEditMode] = useState(false);
  
  const colors = ['#00ffff', '#bf00ff', '#ff0080', '#00ff88', '#ff8c00'];
  
  const addNote = () => {
    const newNote = {
      id: Date.now(),
      title: 'ملاحظة جديدة',
      content: '',
      color: colors[Math.floor(Math.random() * colors.length)],
      date: new Date(),
    };
    setNotes([newNote, ...notes]);
    setActiveNote(newNote.id);
    setEditMode(true);
  };
  
  const updateNote = (id: number, updates: Partial<typeof notes[0]>) => {
    setNotes(notes.map((n) => (n.id === id ? { ...n, ...updates } : n)));
  };
  
  const deleteNote = (id: number) => {
    setNotes(notes.filter((n) => n.id !== id));
    if (activeNote === id) setActiveNote(null);
  };
  
  const currentNote = notes.find((n) => n.id === activeNote);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-orbitron text-lg text-primary flex items-center gap-2">
          <StickyNote className="w-5 h-5" />
          الملاحظات
        </h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={addNote}
          className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </div>
      
      {activeNote && currentNote ? (
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => setActiveNote(null)}
              className="p-2 rounded-lg bg-muted/30"
            >
              <ChevronRight className="w-4 h-4" />
            </motion.button>
            <input
              type="text"
              value={currentNote.title}
              onChange={(e) => updateNote(activeNote, { title: e.target.value })}
              className="flex-1 bg-transparent border-none text-lg font-bold focus:outline-none"
              placeholder="العنوان..."
            />
            <div className="flex gap-1">
              {colors.map((c) => (
                <button
                  key={c}
                  onClick={() => updateNote(activeNote, { color: c })}
                  className={`w-4 h-4 rounded-full ${currentNote.color === c ? 'ring-2 ring-foreground' : ''}`}
                  style={{ background: c }}
                />
              ))}
            </div>
          </div>
          <textarea
            value={currentNote.content}
            onChange={(e) => updateNote(activeNote, { content: e.target.value })}
            className="w-full h-40 bg-space-dark rounded-xl p-4 resize-none focus:outline-none focus:ring-2 focus:ring-primary"
            placeholder="اكتب ملاحظتك هنا..."
          />
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <span>{currentNote.date.toLocaleDateString('ar-EG')}</span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              onClick={() => deleteNote(activeNote)}
              className="text-destructive"
            >
              <Trash className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 max-h-64 overflow-y-auto">
          {notes.map((note) => (
            <motion.button
              key={note.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setActiveNote(note.id)}
              className="p-4 rounded-xl text-left"
              style={{ background: `${note.color}20`, borderLeft: `3px solid ${note.color}` }}
            >
              <div className="font-bold truncate mb-1">{note.title}</div>
              <div className="text-sm text-muted-foreground line-clamp-2">{note.content || 'لا يوجد محتوى'}</div>
              <div className="text-xs text-muted-foreground mt-2">
                {note.date.toLocaleDateString('ar-EG')}
              </div>
            </motion.button>
          ))}
        </div>
      )}
    </motion.div>
  );
};

// ==================== MUSIC PLAYER ====================
const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  const [currentTrack, setCurrentTrack] = useState(0);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState(false);
  
  const tracks = [
    { title: 'Neon Dreams', artist: 'Cyber Beats', duration: '3:45' },
    { title: 'Digital Horizon', artist: 'Future Pulse', duration: '4:12' },
    { title: 'Quantum Wave', artist: 'Synthwave Master', duration: '3:58' },
  ];
  
  useEffect(() => {
    if (isPlaying) {
      const interval = setInterval(() => {
        setProgress((p) => {
          if (p >= 100) {
            if (repeat) return 0;
            setCurrentTrack((t) => (t + 1) % tracks.length);
            return 0;
          }
          return p + 0.5;
        });
      }, 100);
      return () => clearInterval(interval);
    }
  }, [isPlaying, repeat]);
  
  const nextTrack = () => {
    if (shuffle) {
      setCurrentTrack(Math.floor(Math.random() * tracks.length));
    } else {
      setCurrentTrack((t) => (t + 1) % tracks.length);
    }
    setProgress(0);
  };
  
  const prevTrack = () => {
    if (progress > 10) {
      setProgress(0);
    } else {
      setCurrentTrack((t) => (t - 1 + tracks.length) % tracks.length);
      setProgress(0);
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6 hologram-effect"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Music className="w-5 h-5" />
        مشغل الموسيقى
      </h3>
      
      <div className="relative mb-6">
        <motion.div
          animate={{ rotate: isPlaying ? 360 : 0 }}
          transition={{ duration: 4, repeat: isPlaying ? Infinity : 0, ease: 'linear' }}
          className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-neon-purple to-neon-pink p-1"
        >
          <div className="w-full h-full rounded-full bg-space-dark flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-foreground" />
          </div>
        </motion.div>
        {isPlaying && (
          <motion.div
            className="absolute inset-0 flex items-center justify-center"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
          >
            <div className="flex gap-1 items-end">
              {[...Array(5)].map((_, i) => (
                <motion.div
                  key={i}
                  className="w-1 bg-primary rounded-full"
                  animate={{
                    height: ['8px', '24px', '8px'],
                  }}
                  transition={{
                    duration: 0.5,
                    repeat: Infinity,
                    delay: i * 0.1,
                  }}
                />
              ))}
            </div>
          </motion.div>
        )}
      </div>
      
      <div className="text-center mb-4">
        <div className="font-bold text-lg">{tracks[currentTrack].title}</div>
        <div className="text-sm text-muted-foreground">{tracks[currentTrack].artist}</div>
      </div>
      
      <div className="mb-4">
        <Slider
          value={[progress]}
          max={100}
          step={0.1}
          onValueChange={(v) => setProgress(v[0])}
        />
        <div className="flex justify-between text-xs text-muted-foreground mt-1">
          <span>{Math.floor(progress * 0.0375)}:{String(Math.floor((progress * 0.0375 * 60) % 60)).padStart(2, '0')}</span>
          <span>{tracks[currentTrack].duration}</span>
        </div>
      </div>
      
      <div className="flex items-center justify-center gap-4 mb-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShuffle(!shuffle)}
          className={`p-2 rounded-lg ${shuffle ? 'text-primary' : 'text-muted-foreground'}`}
        >
          <Shuffle className="w-5 h-5" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={prevTrack}
          className="p-2"
        >
          <SkipBack className="w-6 h-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsPlaying(!isPlaying)}
          className="p-4 rounded-full bg-primary text-primary-foreground"
        >
          {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={nextTrack}
          className="p-2"
        >
          <SkipForward className="w-6 h-6" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setRepeat(!repeat)}
          className={`p-2 rounded-lg ${repeat ? 'text-primary' : 'text-muted-foreground'}`}
        >
          <Repeat className="w-5 h-5" />
        </motion.button>
      </div>
      
      <div className="flex items-center gap-3">
        <Volume2 className="w-4 h-4 text-muted-foreground" />
        <Slider
          value={[volume]}
          max={100}
          step={1}
          onValueChange={(v) => setVolume(v[0])}
          className="flex-1"
        />
        <span className="text-sm text-muted-foreground w-8">{volume}%</span>
      </div>
    </motion.div>
  );
};

// ==================== TIMER / STOPWATCH ====================
const TimerStopwatch = () => {
  const [mode, setMode] = useState<'timer' | 'stopwatch'>('stopwatch');
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timerInput, setTimerInput] = useState({ hours: 0, minutes: 5, seconds: 0 });
  const [laps, setLaps] = useState<number[]>([]);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning) {
      interval = setInterval(() => {
        setTime((t) => {
          if (mode === 'timer' && t <= 0) {
            setIsRunning(false);
            return 0;
          }
          return mode === 'timer' ? t - 10 : t + 10;
        });
      }, 10);
    }
    return () => clearInterval(interval);
  }, [isRunning, mode]);
  
  const formatTime = (ms: number) => {
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor((ms % 3600000) / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const centiseconds = Math.floor((ms % 1000) / 10);
    
    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(centiseconds).padStart(2, '0')}`;
  };
  
  const reset = () => {
    setIsRunning(false);
    setTime(mode === 'timer' ? (timerInput.hours * 3600 + timerInput.minutes * 60 + timerInput.seconds) * 1000 : 0);
    setLaps([]);
  };
  
  const addLap = () => {
    if (mode === 'stopwatch' && isRunning) {
      setLaps([...laps, time]);
    }
  };
  
  const startTimer = () => {
    if (mode === 'timer' && time === 0) {
      setTime((timerInput.hours * 3600 + timerInput.minutes * 60 + timerInput.seconds) * 1000);
    }
    setIsRunning(true);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Timer className="w-5 h-5" />
        المؤقت والساعة الإيقافية
      </h3>
      
      <Tabs value={mode} onValueChange={(v) => { setMode(v as any); reset(); }}>
        <TabsList className="grid grid-cols-2 mb-4">
          <TabsTrigger value="stopwatch">ساعة إيقاف</TabsTrigger>
          <TabsTrigger value="timer">مؤقت</TabsTrigger>
        </TabsList>
        
        <TabsContent value="stopwatch">
          <div className="text-center">
            <div className="font-mono text-5xl font-bold text-gradient-neon mb-6">
              {formatTime(time)}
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
                onClick={addLap}
                disabled={!isRunning}
                className="p-4 rounded-full bg-neon-purple/20 text-neon-purple disabled:opacity-50"
              >
                <Flag className="w-6 h-6" />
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
            
            {laps.length > 0 && (
              <div className="max-h-32 overflow-y-auto">
                {laps.map((lap, i) => (
                  <div key={i} className="flex justify-between py-1 border-b border-border/50 text-sm">
                    <span className="text-muted-foreground">Lap {i + 1}</span>
                    <span className="font-mono">{formatTime(lap)}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="timer">
          <div className="text-center">
            {!isRunning && time === 0 ? (
              <div className="flex justify-center gap-4 mb-6">
                {['hours', 'minutes', 'seconds'].map((unit) => (
                  <div key={unit} className="text-center">
                    <Input
                      type="number"
                      min={0}
                      max={unit === 'hours' ? 23 : 59}
                      value={timerInput[unit as keyof typeof timerInput]}
                      onChange={(e) => setTimerInput({ ...timerInput, [unit]: parseInt(e.target.value) || 0 })}
                      className="w-16 text-center font-mono text-2xl bg-space-dark"
                    />
                    <span className="text-xs text-muted-foreground">
                      {unit === 'hours' ? 'ساعة' : unit === 'minutes' ? 'دقيقة' : 'ثانية'}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="font-mono text-5xl font-bold text-gradient-neon mb-6">
                {formatTime(time)}
              </div>
            )}
            
            <div className="flex justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => isRunning ? setIsRunning(false) : startTimer()}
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
          </div>
        </TabsContent>
      </Tabs>
    </motion.div>
  );
};

// ==================== MEMORY GAME ====================
const MemoryGame = () => {
  const icons = [Star, Heart, Diamond, Crown, Flame, Snowflake, Sparkles, Zap];
  const [cards, setCards] = useState<Array<{ id: number; icon: any; isFlipped: boolean; isMatched: boolean }>>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);
  
  const initGame = useCallback(() => {
    const shuffled = [...icons, ...icons]
      .sort(() => Math.random() - 0.5)
      .map((icon, i) => ({
        id: i,
        icon,
        isFlipped: false,
        isMatched: false,
      }));
    setCards(shuffled);
    setFlippedCards([]);
    setMoves(0);
    setGameWon(false);
  }, []);
  
  useEffect(() => {
    initGame();
  }, [initGame]);
  
  useEffect(() => {
    if (flippedCards.length === 2) {
      const [first, second] = flippedCards;
      if (cards[first].icon === cards[second].icon) {
        setCards(cards.map((c, i) =>
          i === first || i === second ? { ...c, isMatched: true } : c
        ));
      } else {
        setTimeout(() => {
          setCards(cards.map((c, i) =>
            i === first || i === second ? { ...c, isFlipped: false } : c
          ));
        }, 1000);
      }
      setFlippedCards([]);
      setMoves((m) => m + 1);
    }
  }, [flippedCards, cards]);
  
  useEffect(() => {
    if (cards.length > 0 && cards.every((c) => c.isMatched)) {
      setGameWon(true);
    }
  }, [cards]);
  
  const flipCard = (index: number) => {
    if (flippedCards.length === 2 || cards[index].isFlipped || cards[index].isMatched) return;
    
    setCards(cards.map((c, i) => (i === index ? { ...c, isFlipped: true } : c)));
    setFlippedCards([...flippedCards, index]);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-orbitron text-lg text-primary flex items-center gap-2">
          <Gamepad2 className="w-5 h-5" />
          لعبة الذاكرة
        </h3>
        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">المحاولات: <span className="font-mono text-primary">{moves}</span></span>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={initGame}
            className="p-2 rounded-lg bg-muted/30"
          >
            <RotateCcw className="w-4 h-4" />
          </motion.button>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        {cards.map((card, i) => (
          <motion.button
            key={card.id}
            whileHover={{ scale: card.isFlipped || card.isMatched ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => flipCard(i)}
            className={`aspect-square rounded-xl flex items-center justify-center text-2xl transition-all ${
              card.isFlipped || card.isMatched
                ? 'bg-primary/20 rotate-0'
                : 'bg-muted/50 rotate-180'
            }`}
            style={{ transformStyle: 'preserve-3d' }}
          >
            {(card.isFlipped || card.isMatched) && (
              <card.icon className={`w-8 h-8 ${card.isMatched ? 'text-neon-green' : 'text-primary'}`} />
            )}
          </motion.button>
        ))}
      </div>
      
      <AnimatePresence>
        {gameWon && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="absolute inset-0 flex items-center justify-center bg-background/80 rounded-2xl"
          >
            <div className="text-center">
              <PartyPopper className="w-16 h-16 text-neon-pink mx-auto mb-4" />
              <div className="text-2xl font-bold text-gradient-cyber mb-2">فزت! 🎉</div>
              <div className="text-muted-foreground mb-4">عدد المحاولات: {moves}</div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={initGame}
                className="px-6 py-2 rounded-lg bg-primary text-primary-foreground font-bold"
              >
                العب مرة أخرى
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// ==================== WEATHER WIDGET ====================
const WeatherWidget = () => {
  const [weather, setWeather] = useState({
    city: 'القاهرة',
    temp: 28,
    condition: 'مشمس',
    humidity: 45,
    wind: 12,
    forecast: [
      { day: 'السبت', temp: 30, icon: Sun },
      { day: 'الأحد', temp: 28, icon: Cloud },
      { day: 'الاثنين', temp: 25, icon: Droplet },
      { day: 'الثلاثاء', temp: 27, icon: Wind },
    ],
  });
  
  const conditionIcons: Record<string, any> = {
    'مشمس': Sun,
    'غائم': Cloud,
    'ممطر': Droplet,
    'عاصف': Wind,
  };
  
  const WeatherIcon = conditionIcons[weather.condition] || Sun;
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6 bg-gradient-to-br from-neon-blue/10 to-neon-cyan/10"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Cloud className="w-5 h-5" />
        الطقس
      </h3>
      
      <div className="flex items-center justify-between mb-6">
        <div>
          <div className="text-4xl font-bold">{weather.temp}°</div>
          <div className="text-muted-foreground">{weather.condition}</div>
          <div className="text-sm text-primary flex items-center gap-1 mt-1">
            <MapPin className="w-3 h-3" />
            {weather.city}
          </div>
        </div>
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
        >
          <WeatherIcon className="w-20 h-20 text-neon-orange" />
        </motion.div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-muted/20 rounded-lg p-3 text-center">
          <Droplet className="w-5 h-5 mx-auto mb-1 text-neon-blue" />
          <div className="text-sm text-muted-foreground">الرطوبة</div>
          <div className="font-bold">{weather.humidity}%</div>
        </div>
        <div className="bg-muted/20 rounded-lg p-3 text-center">
          <Wind className="w-5 h-5 mx-auto mb-1 text-neon-cyan" />
          <div className="text-sm text-muted-foreground">الرياح</div>
          <div className="font-bold">{weather.wind} km/h</div>
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-2">
        {weather.forecast.map((day) => (
          <div key={day.day} className="text-center">
            <div className="text-xs text-muted-foreground mb-1">{day.day}</div>
            <day.icon className="w-6 h-6 mx-auto mb-1 text-primary" />
            <div className="text-sm font-bold">{day.temp}°</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// ==================== UNIT CONVERTER ====================
const UnitConverter = () => {
  const [category, setCategory] = useState('length');
  const [fromValue, setFromValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('m');
  const [toUnit, setToUnit] = useState('km');
  
  const categories: Record<string, { units: Record<string, number>; label: string }> = {
    length: {
      label: 'الطول',
      units: { m: 1, km: 0.001, cm: 100, mm: 1000, mi: 0.000621371, ft: 3.28084, in: 39.3701 },
    },
    weight: {
      label: 'الوزن',
      units: { kg: 1, g: 1000, mg: 1000000, lb: 2.20462, oz: 35.274 },
    },
    temperature: {
      label: 'الحرارة',
      units: { c: 1, f: 1, k: 1 },
    },
    area: {
      label: 'المساحة',
      units: { m2: 1, km2: 0.000001, ha: 0.0001, acre: 0.000247105, ft2: 10.7639 },
    },
  };
  
  const convert = () => {
    if (category === 'temperature') {
      const val = parseFloat(fromValue);
      if (fromUnit === 'c' && toUnit === 'f') return (val * 9 / 5 + 32).toFixed(2);
      if (fromUnit === 'f' && toUnit === 'c') return ((val - 32) * 5 / 9).toFixed(2);
      if (fromUnit === 'c' && toUnit === 'k') return (val + 273.15).toFixed(2);
      if (fromUnit === 'k' && toUnit === 'c') return (val - 273.15).toFixed(2);
      if (fromUnit === 'f' && toUnit === 'k') return ((val - 32) * 5 / 9 + 273.15).toFixed(2);
      if (fromUnit === 'k' && toUnit === 'f') return ((val - 273.15) * 9 / 5 + 32).toFixed(2);
      return val.toFixed(2);
    }
    
    const units = categories[category].units;
    const baseValue = parseFloat(fromValue) / units[fromUnit];
    return (baseValue * units[toUnit]).toFixed(6);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Scale className="w-5 h-5" />
        محول الوحدات
      </h3>
      
      <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
        {Object.entries(categories).map(([key, { label }]) => (
          <motion.button
            key={key}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              setCategory(key);
              const units = Object.keys(categories[key].units);
              setFromUnit(units[0]);
              setToUnit(units[1]);
            }}
            className={`px-4 py-2 rounded-lg whitespace-nowrap ${
              category === key ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            {label}
          </motion.button>
        ))}
      </div>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          <Input
            type="number"
            value={fromValue}
            onChange={(e) => setFromValue(e.target.value)}
            className="flex-1 bg-space-dark text-lg"
          />
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="px-3 py-2 rounded-lg bg-muted/30 border-none"
          >
            {Object.keys(categories[category].units).map((unit) => (
              <option key={unit} value={unit}>{unit}</option>
            ))}
          </select>
        </div>
        
        <div className="flex justify-center">
          <motion.button
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
            onClick={() => {
              const temp = fromUnit;
              setFromUnit(toUnit);
              setToUnit(temp);
            }}
            className="p-2 rounded-full bg-muted/30"
          >
            <RefreshCw className="w-5 h-5" />
          </motion.button>
        </div>
        
        <div className="flex gap-2">
          <div className="flex-1 bg-space-dark rounded-lg p-3 text-lg font-mono">
            {convert()}
          </div>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="px-3 py-2 rounded-lg bg-muted/30 border-none"
          >
            {Object.keys(categories[category].units).map((unit) => (
              <option key={unit} value={unit}>{unit}</option>
            ))}
          </select>
        </div>
      </div>
    </motion.div>
  );
};

// ==================== TODO LIST ====================
const TodoList = () => {
  const [todos, setTodos] = useState<Array<{ id: number; text: string; completed: boolean; priority: 'low' | 'medium' | 'high' }>>([
    { id: 1, text: 'استكشف الموقع', completed: false, priority: 'high' },
    { id: 2, text: 'جرب جميع الأدوات', completed: false, priority: 'medium' },
  ]);
  const [newTodo, setNewTodo] = useState('');
  const [filter, setFilter] = useState<'all' | 'active' | 'completed'>('all');
  
  const addTodo = () => {
    if (!newTodo.trim()) return;
    setTodos([
      { id: Date.now(), text: newTodo, completed: false, priority: 'medium' },
      ...todos,
    ]);
    setNewTodo('');
  };
  
  const toggleTodo = (id: number) => {
    setTodos(todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  };
  
  const deleteTodo = (id: number) => {
    setTodos(todos.filter((t) => t.id !== id));
  };
  
  const filteredTodos = todos.filter((t) => {
    if (filter === 'active') return !t.completed;
    if (filter === 'completed') return t.completed;
    return true;
  });
  
  const priorityColors = {
    low: 'text-neon-green',
    medium: 'text-neon-orange',
    high: 'text-neon-pink',
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Check className="w-5 h-5" />
        قائمة المهام
      </h3>
      
      <div className="flex gap-2 mb-4">
        <Input
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          placeholder="أضف مهمة جديدة..."
          className="bg-space-dark"
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={addTodo}
          className="p-2 rounded-lg bg-primary text-primary-foreground"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>
      
      <div className="flex gap-2 mb-4">
        {(['all', 'active', 'completed'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1 rounded text-sm ${
              filter === f ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            {f === 'all' ? 'الكل' : f === 'active' ? 'نشط' : 'مكتمل'}
          </button>
        ))}
      </div>
      
      <div className="space-y-2 max-h-48 overflow-y-auto">
        <AnimatePresence>
          {filteredTodos.map((todo) => (
            <motion.div
              key={todo.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className={`flex items-center gap-3 p-3 rounded-lg bg-muted/20 ${
                todo.completed ? 'opacity-50' : ''
              }`}
            >
              <button onClick={() => toggleTodo(todo.id)}>
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                  todo.completed ? 'bg-primary border-primary' : 'border-muted-foreground'
                }`}>
                  {todo.completed && <Check className="w-3 h-3 text-primary-foreground" />}
                </div>
              </button>
              <span className={`flex-1 ${todo.completed ? 'line-through' : ''}`}>{todo.text}</span>
              <span className={priorityColors[todo.priority]}>●</span>
              <button onClick={() => deleteTodo(todo.id)} className="text-destructive">
                <Trash className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="mt-4 text-sm text-muted-foreground text-center">
        {todos.filter((t) => !t.completed).length} مهام متبقية
      </div>
    </motion.div>
  );
};

// ==================== QR CODE GENERATOR ====================
const QRCodeGenerator = () => {
  const [text, setText] = useState('https://future-x.com');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Simple QR-like pattern generator (visual representation only)
    const size = 200;
    canvas.width = size;
    canvas.height = size;
    
    ctx.fillStyle = '#0a0c12';
    ctx.fillRect(0, 0, size, size);
    
    const moduleSize = 5;
    const modules = Math.floor(size / moduleSize);
    
    // Generate pattern based on text hash
    const hash = text.split('').reduce((a, b) => ((a << 5) - a + b.charCodeAt(0)) | 0, 0);
    
    ctx.fillStyle = '#00ffff';
    
    // Position detection patterns (corners)
    const drawFinder = (x: number, y: number) => {
      const s = moduleSize * 7;
      ctx.fillRect(x, y, s, s);
      ctx.fillStyle = '#0a0c12';
      ctx.fillRect(x + moduleSize, y + moduleSize, s - moduleSize * 2, s - moduleSize * 2);
      ctx.fillStyle = '#00ffff';
      ctx.fillRect(x + moduleSize * 2, y + moduleSize * 2, moduleSize * 3, moduleSize * 3);
    };
    
    drawFinder(moduleSize * 2, moduleSize * 2);
    drawFinder(size - moduleSize * 9, moduleSize * 2);
    drawFinder(moduleSize * 2, size - moduleSize * 9);
    
    // Random data modules
    for (let i = 0; i < modules; i++) {
      for (let j = 0; j < modules; j++) {
        // Skip finder patterns
        if ((i < 10 && j < 10) || (i > modules - 11 && j < 10) || (i < 10 && j > modules - 11)) continue;
        
        if ((hash * (i + 1) * (j + 1)) % 3 === 0) {
          ctx.fillRect(i * moduleSize, j * moduleSize, moduleSize - 1, moduleSize - 1);
        }
      }
    }
  }, [text]);
  
  const downloadQR = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'qrcode.png';
    link.href = canvas.toDataURL();
    link.click();
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <QrCode className="w-5 h-5" />
        مولد QR
      </h3>
      
      <div className="flex justify-center mb-4">
        <canvas ref={canvasRef} className="rounded-lg" />
      </div>
      
      <Input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="أدخل النص أو الرابط..."
        className="bg-space-dark mb-4"
      />
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={downloadQR}
        className="w-full py-2 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-2"
      >
        <Download className="w-4 h-4" />
        تحميل
      </motion.button>
    </motion.div>
  );
};

// ==================== PASSWORD GENERATOR ====================
const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true,
  });
  const [strength, setStrength] = useState(0);
  
  const generatePassword = useCallback(() => {
    let chars = '';
    if (options.uppercase) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (options.lowercase) chars += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) chars += '0123456789';
    if (options.symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';
    
    if (!chars) {
      setPassword('');
      return;
    }
    
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    setPassword(result);
    
    // Calculate strength
    let s = 0;
    if (options.uppercase) s += 25;
    if (options.lowercase) s += 25;
    if (options.numbers) s += 25;
    if (options.symbols) s += 25;
    if (length >= 12) s = Math.min(100, s + 10);
    if (length >= 16) s = Math.min(100, s + 10);
    setStrength(s);
  }, [length, options]);
  
  useEffect(() => {
    generatePassword();
  }, [generatePassword]);
  
  const copyPassword = () => {
    navigator.clipboard.writeText(password);
  };
  
  const strengthColor = strength < 50 ? 'bg-destructive' : strength < 75 ? 'bg-neon-orange' : 'bg-neon-green';
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Key className="w-5 h-5" />
        مولد كلمات المرور
      </h3>
      
      <div className="bg-space-dark rounded-lg p-4 mb-4 flex items-center gap-2">
        <input
          type="text"
          value={password}
          readOnly
          className="flex-1 bg-transparent font-mono text-lg focus:outline-none"
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={copyPassword}
          className="p-2 rounded bg-muted/30"
        >
          <Copy className="w-4 h-4" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={generatePassword}
          className="p-2 rounded bg-primary text-primary-foreground"
        >
          <RefreshCw className="w-4 h-4" />
        </motion.button>
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span>قوة كلمة المرور</span>
          <span>{strength}%</span>
        </div>
        <Progress value={strength} className={strengthColor} />
      </div>
      
      <div className="space-y-4">
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>الطول</span>
            <span className="font-mono">{length}</span>
          </div>
          <Slider
            value={[length]}
            min={8}
            max={32}
            step={1}
            onValueChange={(v) => setLength(v[0])}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-2">
          {[
            { key: 'uppercase', label: 'أحرف كبيرة' },
            { key: 'lowercase', label: 'أحرف صغيرة' },
            { key: 'numbers', label: 'أرقام' },
            { key: 'symbols', label: 'رموز' },
          ].map(({ key, label }) => (
            <div key={key} className="flex items-center justify-between bg-muted/20 rounded-lg p-2">
              <span className="text-sm">{label}</span>
              <Switch
                checked={options[key as keyof typeof options]}
                onCheckedChange={(checked) => setOptions({ ...options, [key]: checked })}
              />
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

// ==================== TEXT ANALYZER ====================
const TextAnalyzer = () => {
  const [text, setText] = useState('');
  
  const stats = useMemo(() => {
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const charsNoSpaces = text.replace(/\s/g, '').length;
    const sentences = text.split(/[.!?]+/).filter(Boolean).length;
    const paragraphs = text.split(/\n\n+/).filter(Boolean).length;
    const readingTime = Math.ceil(words / 200);
    
    return { words, chars, charsNoSpaces, sentences, paragraphs, readingTime };
  }, [text]);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Edit className="w-5 h-5" />
        محلل النصوص
      </h3>
      
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="اكتب أو الصق النص هنا..."
        className="w-full h-32 bg-space-dark rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-primary mb-4"
      />
      
      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'كلمات', value: stats.words },
          { label: 'أحرف', value: stats.chars },
          { label: 'بدون مسافات', value: stats.charsNoSpaces },
          { label: 'جمل', value: stats.sentences },
          { label: 'فقرات', value: stats.paragraphs },
          { label: 'وقت القراءة', value: `${stats.readingTime} د` },
        ].map(({ label, value }) => (
          <div key={label} className="bg-muted/20 rounded-lg p-3 text-center">
            <div className="text-2xl font-bold text-primary">{value}</div>
            <div className="text-xs text-muted-foreground">{label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

// ==================== SOUND VISUALIZER ====================
const SoundVisualizer = () => {
  const [isActive, setIsActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    canvas.width = canvas.offsetWidth;
    canvas.height = 150;
    
    const bars = 50;
    const barWidth = canvas.width / bars - 2;
    
    const animate = () => {
      ctx.fillStyle = 'rgba(10, 12, 18, 0.3)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < bars; i++) {
        const height = isActive
          ? Math.random() * canvas.height * 0.8 + 10
          : 10 + Math.sin(Date.now() / 500 + i * 0.2) * 5;
        
        const hue = (i / bars) * 120 + 180;
        ctx.fillStyle = `hsl(${hue}, 100%, 60%)`;
        
        ctx.fillRect(
          i * (barWidth + 2),
          canvas.height - height,
          barWidth,
          height
        );
      }
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, [isActive]);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5" />
        مرئي الصوت
      </h3>
      
      <canvas ref={canvasRef} className="w-full rounded-lg mb-4" />
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={() => setIsActive(!isActive)}
        className={`w-full py-3 rounded-lg flex items-center justify-center gap-2 ${
          isActive ? 'bg-destructive' : 'bg-primary'
        } text-primary-foreground font-bold`}
      >
        {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
        {isActive ? 'إيقاف المحاكاة' : 'تشغيل المحاكاة'}
      </motion.button>
    </motion.div>
  );
};

// ==================== TYPING SPEED TEST ====================
const TypingSpeedTest = () => {
  const phrases = [
    'التكنولوجيا تغير العالم',
    'البرمجة هي لغة المستقبل',
    'الإبداع لا حدود له',
    'النجاح يبدأ بخطوة واحدة',
  ];
  
  const [currentPhrase, setCurrentPhrase] = useState(phrases[0]);
  const [userInput, setUserInput] = useState('');
  const [startTime, setStartTime] = useState<number | null>(null);
  const [endTime, setEndTime] = useState<number | null>(null);
  const [wpm, setWpm] = useState(0);
  const [accuracy, setAccuracy] = useState(100);
  
  const handleInput = (value: string) => {
    if (!startTime) setStartTime(Date.now());
    setUserInput(value);
    
    // Calculate accuracy
    let correct = 0;
    for (let i = 0; i < value.length; i++) {
      if (value[i] === currentPhrase[i]) correct++;
    }
    setAccuracy(Math.round((correct / value.length) * 100) || 100);
    
    // Check if complete
    if (value === currentPhrase) {
      const end = Date.now();
      setEndTime(end);
      const minutes = (end - startTime!) / 60000;
      const words = currentPhrase.split(' ').length;
      setWpm(Math.round(words / minutes));
    }
  };
  
  const reset = () => {
    setCurrentPhrase(phrases[Math.floor(Math.random() * phrases.length)]);
    setUserInput('');
    setStartTime(null);
    setEndTime(null);
    setWpm(0);
    setAccuracy(100);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Keyboard className="w-5 h-5" />
        اختبار سرعة الكتابة
      </h3>
      
      <div className="bg-space-dark rounded-lg p-4 mb-4 text-center text-lg">
        {currentPhrase.split('').map((char, i) => (
          <span
            key={i}
            className={
              i < userInput.length
                ? userInput[i] === char
                  ? 'text-neon-green'
                  : 'text-destructive'
                : 'text-muted-foreground'
            }
          >
            {char}
          </span>
        ))}
      </div>
      
      <Input
        value={userInput}
        onChange={(e) => handleInput(e.target.value)}
        placeholder="ابدأ الكتابة..."
        disabled={!!endTime}
        className="bg-space-dark mb-4 text-lg"
        dir="rtl"
      />
      
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-muted/20 rounded-lg p-3 text-center">
          <div className="text-2xl font-bold text-primary">{wpm}</div>
          <div className="text-xs text-muted-foreground">كلمة/دقيقة</div>
        </div>
        <div className="bg-muted/20 rounded-lg p-3 text-center">
          <div className={`text-2xl font-bold ${accuracy > 90 ? 'text-neon-green' : accuracy > 70 ? 'text-neon-orange' : 'text-destructive'}`}>
            {accuracy}%
          </div>
          <div className="text-xs text-muted-foreground">دقة</div>
        </div>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={reset}
        className="w-full py-2 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-2"
      >
        <RotateCcw className="w-4 h-4" />
        جديد
      </motion.button>
    </motion.div>
  );
};

// Add Keyboard to imports
const Keyboard = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <line x1="6" y1="8" x2="6" y2="8" />
    <line x1="10" y1="8" x2="10" y2="8" />
    <line x1="14" y1="8" x2="14" y2="8" />
    <line x1="18" y1="8" x2="18" y2="8" />
    <line x1="6" y1="12" x2="18" y2="12" />
    <line x1="8" y1="16" x2="16" y2="16" />
  </svg>
);

// ==================== MAIN COMPONENT ====================
const Index = () => {
  const [activeSection, setActiveSection] = useState('hero');
  
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <ParticlesBackground />
      <FloatingOrbs />
      <CyberGrid />
      
      <Navbar activeSection={activeSection} setActiveSection={setActiveSection} />
      
      <main className="relative z-10">
        <HeroSection />
        
        {/* Tools Section */}
        <section id="tools" className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-gradient-cyber mb-4">
                الأدوات المتقدمة
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto">
                مجموعة شاملة من الأدوات المصممة لتسهيل حياتك اليومية
              </p>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <DigitalClock />
              <FuturisticCalculator />
              <ColorPicker />
              <DrawingCanvas />
              <NotesApp />
              <MusicPlayer />
              <TimerStopwatch />
              <MemoryGame />
              <WeatherWidget />
              <UnitConverter />
              <TodoList />
              <QRCodeGenerator />
              <PasswordGenerator />
              <TextAnalyzer />
              <SoundVisualizer />
              <TypingSpeedTest />
            </div>
          </div>
        </section>
        
        {/* Stats Section */}
        <section className="py-20 relative">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10" />
          <div className="container mx-auto px-4 relative">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { icon: Wrench, value: '16+', label: 'أداة متقدمة' },
                { icon: Code, value: '10K+', label: 'سطر كود' },
                { icon: Sparkles, value: '100%', label: 'تصميم مستقبلي' },
                { icon: Zap, value: '∞', label: 'إمكانيات' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass rounded-2xl p-6 text-center hologram-effect"
                >
                  <stat.icon className="w-10 h-10 mx-auto mb-4 text-primary" />
                  <div className="text-3xl md:text-4xl font-orbitron font-bold text-gradient-neon mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Features Grid */}
        <section className="py-20">
          <div className="container mx-auto px-4">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-gradient-cyber mb-4">
                مميزات الموقع
              </h2>
            </motion.div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Atom, title: 'تصميم ذري', desc: 'واجهة مستوحاة من الفضاء' },
                { icon: Sparkles, title: 'تأثيرات مبهرة', desc: 'رسوم متحركة سلسة' },
                { icon: Layers, title: 'طبقات متعددة', desc: 'تصميم ثلاثي الأبعاد' },
                { icon: Palette, title: 'ألوان نيون', desc: 'تدرجات لونية فريدة' },
                { icon: Monitor, title: 'متجاوب', desc: 'يعمل على جميع الأجهزة' },
                { icon: Zap, title: 'أداء عالي', desc: 'سرعة فائقة' },
                { icon: Shield, title: 'آمن', desc: 'حماية متقدمة' },
                { icon: RefreshCw, title: 'تحديث مستمر', desc: 'ميزات جديدة دائماً' },
              ].map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  whileHover={{ y: -5 }}
                  className="glass rounded-xl p-4 text-center group cursor-pointer"
                >
                  <feature.icon className="w-8 h-8 mx-auto mb-2 text-primary group-hover:scale-110 transition-transform" />
                  <div className="font-bold mb-1">{feature.title}</div>
                  <div className="text-sm text-muted-foreground">{feature.desc}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
        
        {/* Footer */}
        <footer className="py-12 border-t border-border/50">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="flex items-center justify-center gap-3 mb-6"
            >
              <Atom className="w-8 h-8 text-primary animate-spin-slow" />
              <span className="text-2xl font-orbitron font-bold text-gradient-cyber">
                FUTURE X
              </span>
            </motion.div>
            
            <p className="text-muted-foreground mb-6">
              صُنع بـ ❤️ من المستقبل | 2077
            </p>
            
            <div className="flex justify-center gap-4">
              {[Globe, Mail, Phone, MapPin].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.2, y: -3 }}
                  className="p-3 rounded-full glass text-muted-foreground hover:text-primary transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Index;