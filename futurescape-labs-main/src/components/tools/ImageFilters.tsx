import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Image, Download, Upload, RotateCcw } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

const ImageFilters = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [filters, setFilters] = useState({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    blur: 0,
    sepia: 0,
    hue: 0,
    invert: 0,
  });
  
  const filterConfigs = [
    { key: 'brightness', label: 'السطوع', min: 0, max: 200 },
    { key: 'contrast', label: 'التباين', min: 0, max: 200 },
    { key: 'saturation', label: 'التشبع', min: 0, max: 200 },
    { key: 'blur', label: 'الضبابية', min: 0, max: 10 },
    { key: 'sepia', label: 'بني داكن', min: 0, max: 100 },
    { key: 'hue', label: 'تدرج اللون', min: 0, max: 360 },
    { key: 'invert', label: 'عكس', min: 0, max: 100 },
  ];
  
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const img = new window.Image();
    img.onload = () => setImage(img);
    img.src = URL.createObjectURL(file);
  };
  
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || !image) return;
    
    const maxWidth = 300;
    const scale = Math.min(1, maxWidth / image.width);
    canvas.width = image.width * scale;
    canvas.height = image.height * scale;
    
    ctx.filter = `
      brightness(${filters.brightness}%)
      contrast(${filters.contrast}%)
      saturate(${filters.saturation}%)
      blur(${filters.blur}px)
      sepia(${filters.sepia}%)
      hue-rotate(${filters.hue}deg)
      invert(${filters.invert}%)
    `;
    
    ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  }, [image, filters]);
  
  const resetFilters = () => {
    setFilters({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      blur: 0,
      sepia: 0,
      hue: 0,
      invert: 0,
    });
  };
  
  const downloadImage = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'filtered-image.png';
    link.href = canvas.toDataURL();
    link.click();
  };
  
  const presets = [
    { name: 'عادي', filters: { brightness: 100, contrast: 100, saturation: 100, blur: 0, sepia: 0, hue: 0, invert: 0 } },
    { name: 'قديم', filters: { brightness: 110, contrast: 90, saturation: 50, blur: 0, sepia: 60, hue: 0, invert: 0 } },
    { name: 'نابض', filters: { brightness: 110, contrast: 130, saturation: 150, blur: 0, sepia: 0, hue: 0, invert: 0 } },
    { name: 'بارد', filters: { brightness: 100, contrast: 100, saturation: 80, blur: 0, sepia: 0, hue: 180, invert: 0 } },
    { name: 'دافئ', filters: { brightness: 105, contrast: 100, saturation: 120, blur: 0, sepia: 20, hue: 0, invert: 0 } },
  ];
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Image className="w-5 h-5" />
        فلاتر الصور
      </h3>
      
      {!image ? (
        <label className="flex flex-col items-center justify-center h-40 border-2 border-dashed border-primary/30 rounded-xl cursor-pointer hover:border-primary/50 transition-colors">
          <Upload className="w-10 h-10 text-primary mb-2" />
          <span className="text-muted-foreground">اختر صورة</span>
          <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
        </label>
      ) : (
        <>
          <div className="flex justify-center mb-4">
            <canvas ref={canvasRef} className="rounded-lg max-w-full" />
          </div>
          
          <div className="flex gap-2 mb-4 overflow-x-auto pb-2">
            {presets.map((preset) => (
              <motion.button
                key={preset.name}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setFilters(preset.filters)}
                className="px-3 py-1 rounded-full bg-muted/30 text-sm whitespace-nowrap"
              >
                {preset.name}
              </motion.button>
            ))}
          </div>
          
          <div className="space-y-3 max-h-40 overflow-y-auto mb-4">
            {filterConfigs.map(({ key, label, min, max }) => (
              <div key={key}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{label}</span>
                  <span className="font-mono">{filters[key as keyof typeof filters]}</span>
                </div>
                <Slider
                  value={[filters[key as keyof typeof filters]]}
                  min={min}
                  max={max}
                  step={1}
                  onValueChange={(v) => setFilters({ ...filters, [key]: v[0] })}
                />
              </div>
            ))}
          </div>
          
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={resetFilters}
              className="flex-1 py-2 rounded-lg bg-muted/30 flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              إعادة
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={downloadImage}
              className="flex-1 py-2 rounded-lg bg-primary text-primary-foreground flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              تحميل
            </motion.button>
          </div>
        </>
      )}
    </motion.div>
  );
};

export default ImageFilters;
