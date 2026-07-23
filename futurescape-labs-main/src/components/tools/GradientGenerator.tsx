import { useState } from 'react';
import { motion } from 'framer-motion';
import { Palette, Copy, Check, RefreshCw, Plus, Minus } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

interface ColorStop {
  color: string;
  position: number;
}

const GradientGenerator = () => {
  const [stops, setStops] = useState<ColorStop[]>([
    { color: '#00ffff', position: 0 },
    { color: '#bf00ff', position: 100 },
  ]);
  const [angle, setAngle] = useState(135);
  const [type, setType] = useState<'linear' | 'radial'>('linear');
  const [copied, setCopied] = useState(false);
  
  const gradient = type === 'linear'
    ? `linear-gradient(${angle}deg, ${stops.map(s => `${s.color} ${s.position}%`).join(', ')})`
    : `radial-gradient(circle, ${stops.map(s => `${s.color} ${s.position}%`).join(', ')})`;
  
  const cssCode = `background: ${gradient};`;
  
  const addStop = () => {
    if (stops.length >= 5) return;
    const newPosition = 50;
    setStops([...stops, { color: '#ff0080', position: newPosition }].sort((a, b) => a.position - b.position));
  };
  
  const removeStop = (index: number) => {
    if (stops.length <= 2) return;
    setStops(stops.filter((_, i) => i !== index));
  };
  
  const updateStop = (index: number, updates: Partial<ColorStop>) => {
    setStops(stops.map((s, i) => i === index ? { ...s, ...updates } : s));
  };
  
  const randomize = () => {
    const randomColor = () => '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
    setStops(stops.map((s, i) => ({
      ...s,
      color: randomColor(),
      position: i === 0 ? 0 : i === stops.length - 1 ? 100 : Math.round(Math.random() * 100),
    })).sort((a, b) => a.position - b.position));
    setAngle(Math.round(Math.random() * 360));
  };
  
  const copyCSS = () => {
    navigator.clipboard.writeText(cssCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Palette className="w-5 h-5" />
        منشئ التدرجات
      </h3>
      
      <div
        className="w-full h-32 rounded-xl mb-4"
        style={{ background: gradient }}
      />
      
      <div className="flex gap-2 mb-4">
        {(['linear', 'radial'] as const).map((t) => (
          <motion.button
            key={t}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setType(t)}
            className={`flex-1 py-2 rounded-lg ${
              type === t ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            {t === 'linear' ? 'خطي' : 'دائري'}
          </motion.button>
        ))}
      </div>
      
      {type === 'linear' && (
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span>الزاوية</span>
            <span className="font-mono">{angle}°</span>
          </div>
          <Slider
            value={[angle]}
            min={0}
            max={360}
            step={1}
            onValueChange={(v) => setAngle(v[0])}
          />
        </div>
      )}
      
      <div className="space-y-3 mb-4">
        {stops.map((stop, i) => (
          <div key={i} className="flex items-center gap-2">
            <input
              type="color"
              value={stop.color}
              onChange={(e) => updateStop(i, { color: e.target.value })}
              className="w-10 h-10 rounded cursor-pointer"
            />
            <Slider
              value={[stop.position]}
              min={0}
              max={100}
              step={1}
              onValueChange={(v) => updateStop(i, { position: v[0] })}
              className="flex-1"
            />
            <span className="text-sm font-mono w-10">{stop.position}%</span>
            {stops.length > 2 && (
              <button onClick={() => removeStop(i)} className="text-destructive">
                <Minus className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
      
      <div className="flex gap-2 mb-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={addStop}
          disabled={stops.length >= 5}
          className="flex-1 py-2 rounded-lg bg-muted/30 flex items-center justify-center gap-2 disabled:opacity-50"
        >
          <Plus className="w-4 h-4" />
          إضافة لون
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={randomize}
          className="flex-1 py-2 rounded-lg bg-neon-purple/20 text-neon-purple flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          عشوائي
        </motion.button>
      </div>
      
      <div className="relative">
        <pre className="bg-space-dark rounded-lg p-3 text-sm font-mono overflow-x-auto" dir="ltr">
          {cssCode}
        </pre>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={copyCSS}
          className="absolute top-2 right-2 p-2 rounded bg-muted/50"
        >
          {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
        </motion.button>
      </div>
    </motion.div>
  );
};

export default GradientGenerator;
