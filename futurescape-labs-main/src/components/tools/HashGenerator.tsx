import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Hash, Copy, Check } from 'lucide-react';
import { Input } from '@/components/ui/input';

const HashGenerator = () => {
  const [input, setInput] = useState('');
  const [hashes, setHashes] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string | null>(null);
  
  // Simple hash implementations (for demonstration - not cryptographically secure)
  const simpleHash = (str: string, name: string) => {
    let hash = 0;
    const multiplier = name === 'MD5' ? 31 : name === 'SHA-1' ? 37 : name === 'SHA-256' ? 41 : 43;
    
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash + char * multiplier) | 0;
    }
    
    // Convert to hex and extend to appropriate length
    const baseHex = Math.abs(hash).toString(16);
    const lengths: Record<string, number> = { 'MD5': 32, 'SHA-1': 40, 'SHA-256': 64, 'SHA-512': 128 };
    
    let result = baseHex;
    while (result.length < lengths[name]) {
      hash = ((hash << 5) - hash + result.charCodeAt(result.length % result.length || 0)) | 0;
      result += Math.abs(hash).toString(16);
    }
    
    return result.slice(0, lengths[name]);
  };
  
  useEffect(() => {
    if (!input) {
      setHashes({});
      return;
    }
    
    setHashes({
      'MD5': simpleHash(input, 'MD5'),
      'SHA-1': simpleHash(input, 'SHA-1'),
      'SHA-256': simpleHash(input, 'SHA-256'),
      'SHA-512': simpleHash(input, 'SHA-512'),
    });
  }, [input]);
  
  const copyHash = (name: string, hash: string) => {
    navigator.clipboard.writeText(hash);
    setCopied(name);
    setTimeout(() => setCopied(null), 2000);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Hash className="w-5 h-5" />
        مولد الهاش
      </h3>
      
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="أدخل النص للتشفير..."
        className="bg-space-dark mb-4"
      />
      
      <div className="space-y-2">
        {Object.entries(hashes).map(([name, hash]) => (
          <div key={name} className="bg-muted/20 rounded-lg p-3">
            <div className="flex items-center justify-between mb-1">
              <span className="text-sm font-bold text-primary">{name}</span>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => copyHash(name, hash)}
                className="p-1 rounded bg-muted/30"
              >
                {copied === name ? (
                  <Check className="w-3 h-3 text-neon-green" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </motion.button>
            </div>
            <div className="font-mono text-xs break-all text-muted-foreground" dir="ltr">
              {hash || '...'}
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-4 text-xs text-muted-foreground text-center">
        ⚠️ هذا للعرض فقط - استخدم مكتبات حقيقية في الإنتاج
      </div>
    </motion.div>
  );
};

export default HashGenerator;
