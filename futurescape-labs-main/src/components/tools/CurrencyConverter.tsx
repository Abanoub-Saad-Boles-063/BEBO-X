import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, RefreshCw, TrendingUp, TrendingDown } from 'lucide-react';
import { Input } from '@/components/ui/input';

const CurrencyConverter = () => {
  const [amount, setAmount] = useState('1');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EGP');
  
  const currencies: Record<string, { name: string; rate: number; symbol: string }> = {
    USD: { name: 'دولار أمريكي', rate: 1, symbol: '$' },
    EUR: { name: 'يورو', rate: 0.92, symbol: '€' },
    GBP: { name: 'جنيه إسترليني', rate: 0.79, symbol: '£' },
    EGP: { name: 'جنيه مصري', rate: 30.9, symbol: 'ج.م' },
    SAR: { name: 'ريال سعودي', rate: 3.75, symbol: 'ر.س' },
    AED: { name: 'درهم إماراتي', rate: 3.67, symbol: 'د.إ' },
    JPY: { name: 'ين ياباني', rate: 149.5, symbol: '¥' },
    CNY: { name: 'يوان صيني', rate: 7.24, symbol: '¥' },
    INR: { name: 'روبية هندية', rate: 83.12, symbol: '₹' },
    KWD: { name: 'دينار كويتي', rate: 0.31, symbol: 'د.ك' },
  };
  
  const convert = () => {
    const value = parseFloat(amount) || 0;
    const inUSD = value / currencies[fromCurrency].rate;
    return (inUSD * currencies[toCurrency].rate).toFixed(2);
  };
  
  const swapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <DollarSign className="w-5 h-5" />
        محول العملات
      </h3>
      
      <div className="space-y-4">
        <div>
          <label className="text-sm text-muted-foreground mb-1 block">المبلغ</label>
          <Input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="bg-space-dark text-lg"
          />
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex-1">
            <label className="text-sm text-muted-foreground mb-1 block">من</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-space-dark border border-border"
            >
              {Object.entries(currencies).map(([code, { name }]) => (
                <option key={code} value={code}>{code} - {name}</option>
              ))}
            </select>
          </div>
          
          <motion.button
            whileHover={{ rotate: 180 }}
            transition={{ duration: 0.3 }}
            onClick={swapCurrencies}
            className="mt-6 p-2 rounded-full bg-primary/20 text-primary"
          >
            <RefreshCw className="w-5 h-5" />
          </motion.button>
          
          <div className="flex-1">
            <label className="text-sm text-muted-foreground mb-1 block">إلى</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className="w-full px-3 py-2 rounded-lg bg-space-dark border border-border"
            >
              {Object.entries(currencies).map(([code, { name }]) => (
                <option key={code} value={code}>{code} - {name}</option>
              ))}
            </select>
          </div>
        </div>
        
        <div className="bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 rounded-xl p-4 text-center">
          <div className="text-sm text-muted-foreground mb-1">النتيجة</div>
          <div className="text-3xl font-bold text-gradient-neon">
            {currencies[toCurrency].symbol} {convert()}
          </div>
          <div className="text-sm text-muted-foreground mt-1">
            {amount} {fromCurrency} = {convert()} {toCurrency}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default CurrencyConverter;
