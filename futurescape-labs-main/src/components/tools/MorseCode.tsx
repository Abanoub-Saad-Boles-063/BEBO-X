import { useState } from 'react';
import { motion } from 'framer-motion';
import { Radio, Copy, Volume2, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MorseCode = () => {
  const [text, setText] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  
  const morseCode: Record<string, string> = {
    'A': '.-', 'B': '-...', 'C': '-.-.', 'D': '-..', 'E': '.', 'F': '..-.',
    'G': '--.', 'H': '....', 'I': '..', 'J': '.---', 'K': '-.-', 'L': '.-..',
    'M': '--', 'N': '-.', 'O': '---', 'P': '.--.', 'Q': '--.-', 'R': '.-.',
    'S': '...', 'T': '-', 'U': '..-', 'V': '...-', 'W': '.--', 'X': '-..-',
    'Y': '-.--', 'Z': '--..', '0': '-----', '1': '.----', '2': '..---',
    '3': '...--', '4': '....-', '5': '.....', '6': '-....', '7': '--...',
    '8': '---..', '9': '----.', ' ': '/',
  };
  
  const reverseMorse: Record<string, string> = Object.fromEntries(
    Object.entries(morseCode).map(([k, v]) => [v, k])
  );
  
  const encode = (text: string) => {
    return text.toUpperCase().split('').map(char => morseCode[char] || char).join(' ');
  };
  
  const decode = (morse: string) => {
    return morse.split(' ').map(code => reverseMorse[code] || code).join('');
  };
  
  const result = mode === 'encode' ? encode(text) : decode(text);
  
  const playMorse = () => {
    const morse = mode === 'encode' ? result : text;
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    oscillator.frequency.value = 600;
    oscillator.start();
    gainNode.gain.value = 0;
    
    let time = audioContext.currentTime;
    const dotDuration = 0.1;
    const dashDuration = 0.3;
    const pauseDuration = 0.1;
    
    for (const char of morse) {
      if (char === '.') {
        gainNode.gain.setValueAtTime(0.5, time);
        time += dotDuration;
        gainNode.gain.setValueAtTime(0, time);
        time += pauseDuration;
      } else if (char === '-') {
        gainNode.gain.setValueAtTime(0.5, time);
        time += dashDuration;
        gainNode.gain.setValueAtTime(0, time);
        time += pauseDuration;
      } else if (char === ' ') {
        time += pauseDuration * 2;
      } else if (char === '/') {
        time += pauseDuration * 4;
      }
    }
    
    setTimeout(() => {
      oscillator.stop();
      audioContext.close();
    }, (time - audioContext.currentTime) * 1000 + 100);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Radio className="w-5 h-5" />
        شفرة مورس
      </h3>
      
      <div className="flex gap-2 mb-4">
        {(['encode', 'decode'] as const).map((m) => (
          <motion.button
            key={m}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setMode(m); setText(''); }}
            className={`flex-1 py-2 rounded-lg font-bold ${
              mode === m ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            {m === 'encode' ? 'تشفير' : 'فك التشفير'}
          </motion.button>
        ))}
      </div>
      
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={mode === 'encode' ? 'اكتب النص هنا...' : 'أدخل شفرة مورس هنا...'}
        className="w-full h-24 bg-space-dark rounded-lg p-4 resize-none focus:outline-none focus:ring-2 focus:ring-primary mb-4"
        dir={mode === 'encode' ? 'auto' : 'ltr'}
      />
      
      <div className="bg-neon-cyan/10 rounded-lg p-4 mb-4">
        <div className="text-sm text-muted-foreground mb-1">النتيجة:</div>
        <div className="font-mono text-lg break-all" dir="ltr">{result || '...'}</div>
      </div>
      
      <div className="flex gap-2">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => navigator.clipboard.writeText(result)}
          className="flex-1 py-2 rounded-lg bg-muted/30 flex items-center justify-center gap-2"
        >
          <Copy className="w-4 h-4" />
          نسخ
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={playMorse}
          className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-2"
        >
          <Volume2 className="w-4 h-4" />
          تشغيل
        </motion.button>
      </div>
    </motion.div>
  );
};

export default MorseCode;
