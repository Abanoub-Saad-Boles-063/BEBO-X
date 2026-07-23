import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileCode, Copy, Check, Upload, Download } from 'lucide-react';

const Base64Tool = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [mode, setMode] = useState<'encode' | 'decode'>('encode');
  const [copied, setCopied] = useState(false);
  
  const process = () => {
    try {
      if (mode === 'encode') {
        setOutput(btoa(unescape(encodeURIComponent(input))));
      } else {
        setOutput(decodeURIComponent(escape(atob(input))));
      }
    } catch {
      setOutput('خطأ في المعالجة!');
    }
  };
  
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      setInput(result.split(',')[1] || result);
      setMode('decode');
    };
    reader.readAsDataURL(file);
  };
  
  const copyOutput = () => {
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
        <FileCode className="w-5 h-5" />
        أداة Base64
      </h3>
      
      <div className="flex gap-2 mb-4">
        {(['encode', 'decode'] as const).map((m) => (
          <motion.button
            key={m}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => { setMode(m); setInput(''); setOutput(''); }}
            className={`flex-1 py-2 rounded-lg font-bold ${
              mode === m ? 'bg-primary text-primary-foreground' : 'bg-muted/30'
            }`}
          >
            {m === 'encode' ? 'تشفير' : 'فك التشفير'}
          </motion.button>
        ))}
      </div>
      
      <div className="relative mb-4">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={mode === 'encode' ? 'أدخل النص للتشفير...' : 'أدخل Base64 لفك التشفير...'}
          className="w-full h-24 bg-space-dark rounded-lg p-3 resize-none font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          dir="ltr"
        />
        <label className="absolute bottom-2 right-2 p-2 rounded bg-muted/50 cursor-pointer hover:bg-muted/70">
          <Upload className="w-4 h-4" />
          <input type="file" onChange={handleFileUpload} className="hidden" />
        </label>
      </div>
      
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={process}
        className="w-full py-2 rounded-lg bg-primary text-primary-foreground font-bold mb-4"
      >
        معالجة
      </motion.button>
      
      {output && (
        <div className="relative">
          <textarea
            value={output}
            readOnly
            className="w-full h-24 bg-neon-cyan/10 rounded-lg p-3 resize-none font-mono text-sm"
            dir="ltr"
          />
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={copyOutput}
            className="absolute top-2 right-2 p-2 rounded bg-muted/50"
          >
            {copied ? <Check className="w-4 h-4 text-neon-green" /> : <Copy className="w-4 h-4" />}
          </motion.button>
        </div>
      )}
    </motion.div>
  );
};

export default Base64Tool;
