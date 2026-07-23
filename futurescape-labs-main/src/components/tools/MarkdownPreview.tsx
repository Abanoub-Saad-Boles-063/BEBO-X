import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { FileEdit, Eye, Code } from 'lucide-react';

const MarkdownPreview = () => {
  const [markdown, setMarkdown] = useState(`# عنوان رئيسي

هذا نص عادي مع **نص عريض** و *نص مائل*.

## قائمة
- عنصر أول
- عنصر ثاني
- عنصر ثالث

### كود
\`const hello = "مرحباً";\`

> هذا اقتباس مميز

[رابط](https://example.com)`);
  
  const [view, setView] = useState<'split' | 'edit' | 'preview'>('split');
  
  const parseMarkdown = (text: string) => {
    let html = text
      // Headers
      .replace(/^### (.*$)/gim, '<h3 class="text-lg font-bold text-neon-cyan mb-2">$1</h3>')
      .replace(/^## (.*$)/gim, '<h2 class="text-xl font-bold text-neon-purple mb-2">$1</h2>')
      .replace(/^# (.*$)/gim, '<h1 class="text-2xl font-bold text-primary mb-3">$1</h1>')
      // Bold
      .replace(/\*\*(.*?)\*\*/g, '<strong class="text-foreground">$1</strong>')
      // Italic
      .replace(/\*(.*?)\*/g, '<em class="text-neon-pink">$1</em>')
      // Code
      .replace(/`(.*?)`/g, '<code class="bg-muted/50 px-1 rounded font-mono text-neon-green">$1</code>')
      // Blockquote
      .replace(/^> (.*$)/gim, '<blockquote class="border-l-4 border-primary pl-4 my-2 text-muted-foreground">$1</blockquote>')
      // Links
      .replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2" class="text-primary hover:underline">$1</a>')
      // Lists
      .replace(/^- (.*$)/gim, '<li class="ml-4">$1</li>')
      // Paragraphs
      .replace(/\n\n/g, '</p><p class="mb-2">')
      // Line breaks
      .replace(/\n/g, '<br />');
    
    return `<p class="mb-2">${html}</p>`;
  };
  
  const htmlContent = useMemo(() => parseMarkdown(markdown), [markdown]);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-orbitron text-lg text-primary flex items-center gap-2">
          <FileEdit className="w-5 h-5" />
          معاينة Markdown
        </h3>
        <div className="flex gap-1">
          {(['edit', 'split', 'preview'] as const).map((v) => (
            <motion.button
              key={v}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setView(v)}
              className={`p-2 rounded ${view === v ? 'bg-primary text-primary-foreground' : 'bg-muted/30'}`}
            >
              {v === 'edit' ? <Code className="w-4 h-4" /> : v === 'preview' ? <Eye className="w-4 h-4" /> : <FileEdit className="w-4 h-4" />}
            </motion.button>
          ))}
        </div>
      </div>
      
      <div className={`grid gap-4 ${view === 'split' ? 'grid-cols-2' : 'grid-cols-1'}`}>
        {(view === 'edit' || view === 'split') && (
          <textarea
            value={markdown}
            onChange={(e) => setMarkdown(e.target.value)}
            className="w-full h-48 bg-space-dark rounded-lg p-3 resize-none font-mono text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            dir="auto"
          />
        )}
        
        {(view === 'preview' || view === 'split') && (
          <div
            className="w-full h-48 bg-space-dark rounded-lg p-3 overflow-y-auto text-sm"
            dangerouslySetInnerHTML={{ __html: htmlContent }}
          />
        )}
      </div>
    </motion.div>
  );
};

export default MarkdownPreview;
