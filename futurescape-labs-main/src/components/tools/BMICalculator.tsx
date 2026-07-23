import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, Scale, Ruler } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Slider } from '@/components/ui/slider';

const BMICalculator = () => {
  const [weight, setWeight] = useState(70);
  const [height, setHeight] = useState(170);
  const [age, setAge] = useState(25);
  const [gender, setGender] = useState<'male' | 'female'>('male');
  
  const bmi = weight / Math.pow(height / 100, 2);
  
  const getCategory = (bmi: number) => {
    if (bmi < 18.5) return { label: 'نحيف', color: 'text-neon-blue', bg: 'bg-neon-blue/20' };
    if (bmi < 25) return { label: 'طبيعي', color: 'text-neon-green', bg: 'bg-neon-green/20' };
    if (bmi < 30) return { label: 'زيادة وزن', color: 'text-neon-orange', bg: 'bg-neon-orange/20' };
    return { label: 'سمنة', color: 'text-destructive', bg: 'bg-destructive/20' };
  };
  
  const category = getCategory(bmi);
  
  const getIdealWeight = () => {
    const minBMI = 18.5;
    const maxBMI = 24.9;
    const heightM = height / 100;
    return {
      min: (minBMI * heightM * heightM).toFixed(1),
      max: (maxBMI * heightM * heightM).toFixed(1),
    };
  };
  
  const ideal = getIdealWeight();
  
  // Calculate BMR (Basal Metabolic Rate)
  const getBMR = () => {
    if (gender === 'male') {
      return 88.362 + (13.397 * weight) + (4.799 * height) - (5.677 * age);
    }
    return 447.593 + (9.247 * weight) + (3.098 * height) - (4.330 * age);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Heart className="w-5 h-5" />
        حاسبة كتلة الجسم
      </h3>
      
      <div className="space-y-4">
        <div className="flex gap-2">
          {(['male', 'female'] as const).map((g) => (
            <motion.button
              key={g}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setGender(g)}
              className={`flex-1 py-2 rounded-lg font-bold ${
                gender === g ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
              }`}
            >
              {g === 'male' ? '♂ ذكر' : '♀ أنثى'}
            </motion.button>
          ))}
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="flex items-center gap-1"><Ruler className="w-4 h-4" /> الطول</span>
            <span className="font-mono">{height} سم</span>
          </div>
          <Slider
            value={[height]}
            min={100}
            max={220}
            step={1}
            onValueChange={(v) => setHeight(v[0])}
          />
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="flex items-center gap-1"><Scale className="w-4 h-4" /> الوزن</span>
            <span className="font-mono">{weight} كجم</span>
          </div>
          <Slider
            value={[weight]}
            min={30}
            max={200}
            step={1}
            onValueChange={(v) => setWeight(v[0])}
          />
        </div>
        
        <div>
          <div className="flex justify-between text-sm mb-2">
            <span>العمر</span>
            <span className="font-mono">{age} سنة</span>
          </div>
          <Slider
            value={[age]}
            min={10}
            max={100}
            step={1}
            onValueChange={(v) => setAge(v[0])}
          />
        </div>
        
        <div className={`${category.bg} rounded-xl p-4 text-center`}>
          <div className="text-4xl font-bold mb-2">
            <span className={category.color}>{bmi.toFixed(1)}</span>
          </div>
          <div className={`text-lg font-bold ${category.color}`}>{category.label}</div>
        </div>
        
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="bg-muted/20 rounded-lg p-3">
            <div className="text-xs text-muted-foreground">الوزن المثالي</div>
            <div className="font-mono text-sm">{ideal.min} - {ideal.max} كجم</div>
          </div>
          <div className="bg-muted/20 rounded-lg p-3">
            <div className="text-xs text-muted-foreground">السعرات اليومية</div>
            <div className="font-mono text-sm">{Math.round(getBMR())} سعرة</div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default BMICalculator;
