import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Dices, RotateCcw, History } from 'lucide-react';

const DiceRoller = () => {
  const [diceType, setDiceType] = useState(6);
  const [diceCount, setDiceCount] = useState(2);
  const [results, setResults] = useState<number[]>([]);
  const [isRolling, setIsRolling] = useState(false);
  const [history, setHistory] = useState<{ dice: string; result: number; rolls: number[] }[]>([]);
  
  const diceTypes = [4, 6, 8, 10, 12, 20, 100];
  
  const rollDice = () => {
    setIsRolling(true);
    const rolls: number[][] = [];
    
    // Simulate rolling animation
    let count = 0;
    const interval = setInterval(() => {
      const tempResults = Array.from({ length: diceCount }, () => 
        Math.floor(Math.random() * diceType) + 1
      );
      setResults(tempResults);
      count++;
      
      if (count >= 15) {
        clearInterval(interval);
        const finalResults = Array.from({ length: diceCount }, () => 
          Math.floor(Math.random() * diceType) + 1
        );
        setResults(finalResults);
        setIsRolling(false);
        
        setHistory([
          {
            dice: `${diceCount}d${diceType}`,
            result: finalResults.reduce((a, b) => a + b, 0),
            rolls: finalResults,
          },
          ...history.slice(0, 9),
        ]);
      }
    }, 50);
  };
  
  const total = results.reduce((a, b) => a + b, 0);
  
  const getDiceFace = (value: number) => {
    if (diceType !== 6) return value;
    
    const faces: Record<number, string> = {
      1: '⚀', 2: '⚁', 3: '⚂', 4: '⚃', 5: '⚄', 6: '⚅',
    };
    return faces[value] || value;
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Dices className="w-5 h-5" />
        رمي النرد
      </h3>
      
      <div className="mb-4">
        <div className="text-sm text-muted-foreground mb-2">نوع النرد</div>
        <div className="flex gap-2 flex-wrap">
          {diceTypes.map((type) => (
            <motion.button
              key={type}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDiceType(type)}
              className={`px-3 py-1 rounded-lg text-sm ${
                diceType === type ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
              }`}
            >
              d{type}
            </motion.button>
          ))}
        </div>
      </div>
      
      <div className="mb-4">
        <div className="text-sm text-muted-foreground mb-2">عدد النرد: {diceCount}</div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setDiceCount(Math.max(1, diceCount - 1))}
            className="w-10 h-10 rounded-lg bg-muted/30 text-xl"
          >
            -
          </button>
          <div className="flex-1 h-2 bg-muted/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: `${(diceCount / 10) * 100}%` }}
            />
          </div>
          <button
            onClick={() => setDiceCount(Math.min(10, diceCount + 1))}
            className="w-10 h-10 rounded-lg bg-muted/30 text-xl"
          >
            +
          </button>
        </div>
      </div>
      
      <div className="flex flex-wrap justify-center gap-3 mb-4 min-h-16">
        <AnimatePresence mode="wait">
          {results.map((result, i) => (
            <motion.div
              key={`${i}-${result}`}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ 
                scale: 1, 
                rotate: isRolling ? [0, 360] : 0,
              }}
              transition={{ 
                duration: isRolling ? 0.1 : 0.3,
                repeat: isRolling ? Infinity : 0,
              }}
              className={`w-14 h-14 rounded-lg flex items-center justify-center font-bold text-xl ${
                diceType === 6 ? 'text-4xl' : ''
              } ${
                result === diceType ? 'bg-neon-green/30 text-neon-green' :
                result === 1 ? 'bg-destructive/30 text-destructive' :
                'bg-primary/20 text-primary'
              }`}
            >
              {diceType === 6 ? getDiceFace(result) : result}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      {results.length > 0 && (
        <div className="text-center mb-4">
          <span className="text-sm text-muted-foreground">المجموع: </span>
          <span className="text-3xl font-bold text-gradient-cyber">{total}</span>
        </div>
      )}
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={rollDice}
        disabled={isRolling}
        className="w-full py-3 rounded-lg bg-gradient-to-r from-neon-purple to-neon-pink text-white font-bold flex items-center justify-center gap-2 disabled:opacity-50"
      >
        <Dices className={`w-5 h-5 ${isRolling ? 'animate-spin' : ''}`} />
        {isRolling ? 'جاري الرمي...' : 'رمي النرد'}
      </motion.button>
      
      {history.length > 0 && (
        <div className="mt-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
            <History className="w-4 h-4" />
            السجل
          </div>
          <div className="space-y-1 max-h-24 overflow-y-auto">
            {history.map((h, i) => (
              <div key={i} className="flex items-center justify-between text-sm bg-muted/20 rounded p-2">
                <span className="font-mono text-primary">{h.dice}</span>
                <span className="text-muted-foreground">[{h.rolls.join(', ')}]</span>
                <span className="font-bold">{h.result}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
};

export default DiceRoller;
