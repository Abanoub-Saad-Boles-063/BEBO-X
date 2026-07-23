import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Copy, Check, RefreshCw } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

const LoremGenerator = () => {
  const [type, setType] = useState<'words' | 'sentences' | 'paragraphs'>('paragraphs');
  const [count, setCount] = useState(3);
  const [copied, setCopied] = useState(false);
  
  const loremWords = [
    'لوريم', 'إيبسوم', 'دولار', 'سيت', 'أميت', 'كونسيكتيتور', 'أديبيسيسينغ', 'إليت',
    'سيد', 'دو', 'إيوسمود', 'تيمبور', 'إنسيديدونت', 'أوت', 'لابوري', 'إت', 'دولوري',
    'ماغنا', 'أليكوا', 'أوت', 'إنيم', 'أد', 'مينيم', 'فينيام', 'كويس', 'نوستورود',
    'إكسيرسيتاتيون', 'أولامكو', 'لابوريس', 'نيسي', 'أوت', 'أليكويب', 'إكس', 'إيا',
    'كومودو', 'كونسيكوات', 'دويس', 'أوتي', 'إيروري', 'دولور', 'إن', 'ريبريهينديريت',
  ];
  
  const generateWords = (n: number) => {
    const result: string[] = [];
    for (let i = 0; i < n; i++) {
      result.push(loremWords[Math.floor(Math.random() * loremWords.length)]);
    }
    return result.join(' ');
  };
  
  const generateSentence = () => {
    const wordCount = 8 + Math.floor(Math.random() * 10);
    const sentence = generateWords(wordCount);
    return sentence.charAt(0).toUpperCase() + sentence.slice(1) + '.';
  };
  
  const generateParagraph = () => {
    const sentenceCount = 4 + Math.floor(Math.random() * 4);
    const sentences: string[] = [];
    for (let i = 0; i < sentenceCount; i++) {
      sentences.push(generateSentence());
    }
    return sentences.join(' ');
  };
  
  const generate = () => {
    switch (type) {
      case 'words':
        return generateWords(count);
      case 'sentences':
        return Array.from({ length: count }, generateSentence).join(' ');
      case 'paragraphs':
        return Array.from({ length: count }, generateParagraph).join('\n\n');
    }
  };
  
  const [output, setOutput] = useState(generate());
  
  const regenerate = () => {
    setOutput(generate());
  };
  
  const copyText = () => {
    navigator.clipboard.writeText(output);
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
        <FileText className="w-5 h-5" />
        مولد النصوص العربية
      </h3>
      
      <div className="flex gap-2 mb-4">
        {(['words', 'sentences', 'paragraphs'] as const).map((t) => (
          <motion.button
            key={t}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setType(t)}
            className={`flex-1 py-2 rounded-lg text-sm ${
              type === t ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            {t === 'words' ? 'كلمات' : t === 'sentences' ? 'جمل' : 'فقرات'}
          </motion.button>
        ))}
      </div>
      
      <div className="mb-4">
        <div className="flex justify-between text-sm mb-2">
          <span>العدد</span>
          <span className="font-mono">{count}</span>
        </div>
        <Slider
          value={[count]}
          min={1}
          max={type === 'words' ? 100 : type === 'sentences' ? 20 : 10}
          step={1}
          onValueChange={(v) => setCount(v[0])}
        />
      </div>
      
      <div className="flex gap-2 mb-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={regenerate}
          className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" />
          توليد
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={copyText}
          className="flex-1 py-2 rounded-lg bg-muted/30 flex items-center justify-center gap-2"
        >
          {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
          نسخ
        </motion.button>
      </div>
      
      <div className="bg-space-dark rounded-lg p-4 max-h-40 overflow-y-auto text-sm leading-relaxed">
        {output}
      </div>
    </motion.div>
  );
};

export default LoremGenerator;
