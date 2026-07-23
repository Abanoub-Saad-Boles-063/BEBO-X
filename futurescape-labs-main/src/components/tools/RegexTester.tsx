import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Copy, Check, AlertCircle } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';

const RegexTester = () => {
  const [pattern, setPattern] = useState('');
  const [text, setText] = useState('');
  const [flags, setFlags] = useState({ g: true, i: false, m: false });
  const [copied, setCopied] = useState(false);
  
  const result = useMemo(() => {
    if (!pattern || !text) return { matches: [], error: '' };
    
    try {
      const flagStr = Object.entries(flags).filter(([_, v]) => v).map(([k]) => k).join('');
      const regex = new RegExp(pattern, flagStr);
      const matches: { match: string; index: number; groups: string[] }[] = [];
      
      let match;
      if (flags.g) {
        while ((match = regex.exec(text)) !== null) {
          matches.push({
            match: match[0],
            index: match.index,
            groups: match.slice(1),
          });
        }
      } else {
        match = regex.exec(text);
        if (match) {
          matches.push({
            match: match[0],
            index: match.index,
            groups: match.slice(1),
          });
        }
      }
      
      return { matches, error: '' };
    } catch (e: any) {
      return { matches: [], error: e.message };
    }
  }, [pattern, text, flags]);
  
  const highlightedText = useMemo(() => {
    if (!pattern || !text || result.error) return text;
    
    try {
      const flagStr = Object.entries(flags).filter(([_, v]) => v).map(([k]) => k).join('');
      const regex = new RegExp(`(${pattern})`, flagStr);
      return text.split(regex);
    } catch {
      return [text];
    }
  }, [pattern, text, flags, result.error]);
  
  const commonPatterns = [
    { label: 'بريد إلكتروني', pattern: '[\\w.-]+@[\\w.-]+\\.\\w+' },
    { label: 'رقم هاتف', pattern: '\\+?\\d{1,4}[-.\\s]?\\(?\\d{1,3}?\\)?[-.\\s]?\\d{1,4}[-.\\s]?\\d{1,4}' },
    { label: 'URL', pattern: 'https?:\\/\\/[\\w\\.-]+(?:\\.[\\w\\.-]+)+[\\w\\-._~:/?#\\[\\]@!$&\'()*+,;=]*' },
    { label: 'تاريخ', pattern: '\\d{2,4}[-/]\\d{1,2}[-/]\\d{1,2}' },
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Search className="w-5 h-5" />
        اختبار Regex
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">النمط (Pattern)</label>
          <Input
            value={pattern}
            onChange={(e) => setPattern(e.target.value)}
            placeholder="[a-zA-Z]+"
            className="bg-space-dark font-mono"
            dir="ltr"
          />
        </div>
        
        <div className="flex gap-4">
          {Object.entries(flags).map(([flag, value]) => (
            <div key={flag} className="flex items-center gap-2">
              <Switch checked={value} onCheckedChange={(v) => setFlags({ ...flags, [flag]: v })} />
              <span className="text-sm font-mono">{flag}</span>
            </div>
          ))}
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {commonPatterns.map(({ label, pattern: p }) => (
            <motion.button
              key={label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setPattern(p)}
              className="px-3 py-1 text-xs rounded-full bg-muted/30 hover:bg-muted/50"
            >
              {label}
            </motion.button>
          ))}
        </div>
        
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">النص</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="أدخل النص للاختبار..."
            className="w-full h-24 bg-space-dark rounded-lg p-3 resize-none text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        
        {result.error && (
          <div className="flex items-center gap-2 text-destructive text-sm">
            <AlertCircle className="w-4 h-4" />
            {result.error}
          </div>
        )}
        
        <div className="bg-muted/20 rounded-lg p-3">
          <div className="text-sm text-muted-foreground mb-2">
            المطابقات: <span className="text-primary font-bold">{result.matches.length}</span>
          </div>
        <div className="text-sm break-all">
            {Array.isArray(highlightedText) && highlightedText.length > 1 ? (
              highlightedText.map((part, i) => (
                <span key={i} className={i % 2 === 1 ? 'bg-primary/30 text-primary rounded px-1' : ''}>
                  {part}
                </span>
              ))
            ) : (
              text
            )}
          </div>
        </div>
        
        {result.matches.length > 0 && (
          <div className="space-y-1 max-h-24 overflow-y-auto">
            {result.matches.map((m, i) => (
              <div key={i} className="flex items-center justify-between bg-space-dark rounded p-2 text-sm">
                <span className="font-mono text-neon-green">"{m.match}"</span>
                <span className="text-muted-foreground">موقع: {m.index}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default RegexTester;
