import { useState } from 'react';
import { motion } from 'framer-motion';
import { Code, Copy, Check, AlertCircle, Minimize2, Maximize2 } from 'lucide-react';

const JsonFormatter = () => {
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);
  
  const formatJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed, null, 2));
      setError('');
    } catch (e) {
      setError('JSON غير صالح!');
      setOutput('');
    }
  };
  
  const minifyJson = () => {
    try {
      const parsed = JSON.parse(input);
      setOutput(JSON.stringify(parsed));
      setError('');
    } catch (e) {
      setError('JSON غير صالح!');
      setOutput('');
    }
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
        <Code className="w-5 h-5" />
        منسق JSON
      </h3>
      
      <textarea
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder='{"key": "value"}'
        className="w-full h-28 bg-space-dark rounded-lg p-3 resize-none font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary mb-2"
        dir="ltr"
      />
      
      <div className="flex gap-2 mb-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={formatJson}
          className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-2"
        >
          <Maximize2 className="w-4 h-4" />
          تنسيق
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={minifyJson}
          className="flex-1 py-2 rounded-lg bg-muted/30 flex items-center justify-center gap-2"
        >
          <Minimize2 className="w-4 h-4" />
          ضغط
        </motion.button>
      </div>
      
      {error && (
        <div className="flex items-center gap-2 text-destructive mb-2">
          <AlertCircle className="w-4 h-4" />
          {error}
        </div>
      )}
      
      {output && (
        <div className="relative">
          <pre className="bg-space-dark rounded-lg p-3 text-sm overflow-auto max-h-40 font-mono" dir="ltr">
            {output}
          </pre>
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

export default JsonFormatter;
