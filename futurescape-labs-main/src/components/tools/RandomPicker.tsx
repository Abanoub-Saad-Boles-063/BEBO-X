import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shuffle, Plus, Trash, Dices, Users, Gift } from 'lucide-react';
import { Input } from '@/components/ui/input';

const RandomPicker = () => {
  const [items, setItems] = useState<string[]>(['خيار 1', 'خيار 2', 'خيار 3']);
  const [newItem, setNewItem] = useState('');
  const [result, setResult] = useState<string | null>(null);
  const [isSpinning, setIsSpinning] = useState(false);
  const [mode, setMode] = useState<'single' | 'team' | 'order'>('single');
  const [teamCount, setTeamCount] = useState(2);
  const [teams, setTeams] = useState<string[][]>([]);
  const [orderedList, setOrderedList] = useState<string[]>([]);
  
  const addItem = () => {
    if (!newItem.trim() || items.includes(newItem.trim())) return;
    setItems([...items, newItem.trim()]);
    setNewItem('');
  };
  
  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };
  
  const pickRandom = () => {
    if (items.length === 0) return;
    
    setIsSpinning(true);
    setResult(null);
    setTeams([]);
    setOrderedList([]);
    
    // Simulate spinning
    let count = 0;
    const maxCount = 20;
    const interval = setInterval(() => {
      if (mode === 'single') {
        setResult(items[Math.floor(Math.random() * items.length)]);
      }
      count++;
      if (count >= maxCount) {
        clearInterval(interval);
        setIsSpinning(false);
        
        if (mode === 'single') {
          setResult(items[Math.floor(Math.random() * items.length)]);
        } else if (mode === 'team') {
          const shuffled = [...items].sort(() => Math.random() - 0.5);
          const newTeams: string[][] = Array.from({ length: teamCount }, () => []);
          shuffled.forEach((item, i) => {
            newTeams[i % teamCount].push(item);
          });
          setTeams(newTeams);
        } else {
          setOrderedList([...items].sort(() => Math.random() - 0.5));
        }
      }
    }, 50);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Dices className="w-5 h-5" />
        المنتقي العشوائي
      </h3>
      
      <div className="flex gap-2 mb-4">
        {(['single', 'team', 'order'] as const).map((m) => (
          <motion.button
            key={m}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setMode(m)}
            className={`flex-1 py-2 rounded-lg text-sm flex items-center justify-center gap-1 ${
              mode === m ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            {m === 'single' ? <Gift className="w-3 h-3" /> : m === 'team' ? <Users className="w-3 h-3" /> : <Shuffle className="w-3 h-3" />}
            {m === 'single' ? 'واحد' : m === 'team' ? 'فرق' : 'ترتيب'}
          </motion.button>
        ))}
      </div>
      
      {mode === 'team' && (
        <div className="flex items-center gap-2 mb-4">
          <span className="text-sm">عدد الفرق:</span>
          <button
            onClick={() => setTeamCount(Math.max(2, teamCount - 1))}
            className="w-8 h-8 rounded bg-muted/30"
          >
            -
          </button>
          <span className="font-mono w-8 text-center">{teamCount}</span>
          <button
            onClick={() => setTeamCount(Math.min(10, teamCount + 1))}
            className="w-8 h-8 rounded bg-muted/30"
          >
            +
          </button>
        </div>
      )}
      
      <div className="flex gap-2 mb-4">
        <Input
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && addItem()}
          placeholder="أضف عنصراً..."
          className="bg-space-dark"
        />
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={addItem}
          className="p-2 rounded-lg bg-primary text-primary-foreground"
        >
          <Plus className="w-5 h-5" />
        </motion.button>
      </div>
      
      <div className="flex flex-wrap gap-2 mb-4 max-h-24 overflow-y-auto">
        {items.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center gap-2 bg-muted/30 rounded-lg px-3 py-1"
          >
            <span className="text-sm">{item}</span>
            <button onClick={() => removeItem(i)} className="text-destructive">
              <Trash className="w-3 h-3" />
            </button>
          </motion.div>
        ))}
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={pickRandom}
        disabled={items.length < 2 || isSpinning}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-neon-cyan to-neon-purple text-primary-foreground font-bold flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Shuffle className={`w-5 h-5 ${isSpinning ? 'animate-spin' : ''}`} />
        {isSpinning ? 'جاري الاختيار...' : 'اختر عشوائياً'}
      </motion.button>
      
      <AnimatePresence>
        {result && mode === 'single' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-4 text-center"
          >
            <div className="text-sm text-muted-foreground mb-1">النتيجة:</div>
            <div className="text-2xl font-bold text-gradient-cyber">{result}</div>
          </motion.div>
        )}
        
        {teams.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 grid grid-cols-2 gap-2"
          >
            {teams.map((team, i) => (
              <div key={i} className="bg-muted/20 rounded-lg p-2">
                <div className="text-sm font-bold text-primary mb-1">الفريق {i + 1}</div>
                <div className="text-xs space-y-1">
                  {team.map((member, j) => (
                    <div key={j}>{member}</div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        )}
        
        {orderedList.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4"
          >
            <div className="text-sm text-muted-foreground mb-2">الترتيب العشوائي:</div>
            <div className="space-y-1">
              {orderedList.map((item, i) => (
                <div key={i} className="flex items-center gap-2 bg-muted/20 rounded-lg p-2">
                  <span className="w-6 h-6 rounded-full bg-primary/20 text-primary text-sm flex items-center justify-center">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default RandomPicker;
