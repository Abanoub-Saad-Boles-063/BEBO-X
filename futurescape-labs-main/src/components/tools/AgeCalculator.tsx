import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Cake, Clock, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';

const AgeCalculator = () => {
  const [birthDate, setBirthDate] = useState('');
  
  const ageDetails = useMemo(() => {
    if (!birthDate) return null;
    
    const birth = new Date(birthDate);
    const now = new Date();
    
    if (birth > now) return null;
    
    // Calculate years, months, days
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    let days = now.getDate() - birth.getDate();
    
    if (days < 0) {
      months--;
      const lastMonth = new Date(now.getFullYear(), now.getMonth(), 0);
      days += lastMonth.getDate();
    }
    
    if (months < 0) {
      years--;
      months += 12;
    }
    
    // Total calculations
    const diffMs = now.getTime() - birth.getTime();
    const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    const totalMonths = years * 12 + months;
    const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
    const totalMinutes = Math.floor(diffMs / (1000 * 60));
    
    // Next birthday
    const nextBirthday = new Date(now.getFullYear(), birth.getMonth(), birth.getDate());
    if (nextBirthday < now) {
      nextBirthday.setFullYear(nextBirthday.getFullYear() + 1);
    }
    const daysUntilBirthday = Math.ceil((nextBirthday.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    
    // Zodiac sign
    const zodiacSigns = [
      { name: 'الجدي', start: [1, 20], end: [2, 18], emoji: '♑' },
      { name: 'الدلو', start: [2, 19], end: [3, 20], emoji: '♒' },
      { name: 'الحوت', start: [3, 21], end: [4, 19], emoji: '♓' },
      { name: 'الحمل', start: [4, 20], end: [5, 20], emoji: '♈' },
      { name: 'الثور', start: [5, 21], end: [6, 20], emoji: '♉' },
      { name: 'الجوزاء', start: [6, 21], end: [7, 22], emoji: '♊' },
      { name: 'السرطان', start: [7, 23], end: [8, 22], emoji: '♋' },
      { name: 'الأسد', start: [8, 23], end: [9, 22], emoji: '♌' },
      { name: 'العذراء', start: [9, 23], end: [10, 22], emoji: '♍' },
      { name: 'الميزان', start: [10, 23], end: [11, 21], emoji: '♎' },
      { name: 'العقرب', start: [11, 22], end: [12, 21], emoji: '♏' },
      { name: 'القوس', start: [12, 22], end: [1, 19], emoji: '♐' },
    ];
    
    const month = birth.getMonth() + 1;
    const day = birth.getDate();
    const zodiac = zodiacSigns.find(z => {
      if (z.start[0] === z.end[0]) {
        return month === z.start[0] && day >= z.start[1] && day <= z.end[1];
      }
      if (z.start[0] > z.end[0]) {
        return (month === z.start[0] && day >= z.start[1]) || (month === z.end[0] && day <= z.end[1]);
      }
      return (month === z.start[0] && day >= z.start[1]) || (month === z.end[0] && day <= z.end[1]);
    }) || zodiacSigns[0];
    
    // Day of week born
    const daysOfWeek = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
    const dayBorn = daysOfWeek[birth.getDay()];
    
    // Heartbeats (average 80 bpm)
    const heartbeats = totalMinutes * 80;
    
    return {
      years,
      months,
      days,
      totalDays,
      totalWeeks,
      totalMonths,
      totalHours,
      totalMinutes,
      daysUntilBirthday,
      zodiac,
      dayBorn,
      heartbeats,
      nextAge: years + 1,
    };
  }, [birthDate]);
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5" />
        حاسبة العمر
      </h3>
      
      <div className="mb-4">
        <label className="text-sm text-muted-foreground mb-1 block">تاريخ الميلاد</label>
        <Input
          type="date"
          value={birthDate}
          onChange={(e) => setBirthDate(e.target.value)}
          className="bg-space-dark"
        />
      </div>
      
      {ageDetails && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="text-center bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 rounded-xl p-4">
            <div className="text-4xl font-bold text-gradient-cyber mb-2">
              {ageDetails.years} سنة
            </div>
            <div className="text-lg text-muted-foreground">
              و {ageDetails.months} شهر و {ageDetails.days} يوم
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            {[
              { label: 'إجمالي الأيام', value: ageDetails.totalDays.toLocaleString() },
              { label: 'إجمالي الأسابيع', value: ageDetails.totalWeeks.toLocaleString() },
              { label: 'إجمالي الشهور', value: ageDetails.totalMonths.toLocaleString() },
              { label: 'إجمالي الساعات', value: ageDetails.totalHours.toLocaleString() },
            ].map((item) => (
              <div key={item.label} className="bg-muted/20 rounded-lg p-2 text-center">
                <div className="text-lg font-bold text-primary">{item.value}</div>
                <div className="text-xs text-muted-foreground">{item.label}</div>
              </div>
            ))}
          </div>
          
          <div className="flex items-center justify-between bg-neon-pink/10 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Cake className="w-5 h-5 text-neon-pink" />
              <span className="text-sm">العيد القادم</span>
            </div>
            <div className="text-right">
              <div className="font-bold text-neon-pink">{ageDetails.daysUntilBirthday} يوم</div>
              <div className="text-xs text-muted-foreground">العمر {ageDetails.nextAge}</div>
            </div>
          </div>
          
          <div className="flex items-center justify-between bg-muted/20 rounded-lg p-3">
            <span className="text-sm">برج الميلاد</span>
            <div className="flex items-center gap-2">
              <span className="text-2xl">{ageDetails.zodiac.emoji}</span>
              <span className="font-bold">{ageDetails.zodiac.name}</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between bg-muted/20 rounded-lg p-3">
            <span className="text-sm">يوم الولادة</span>
            <span className="font-bold">{ageDetails.dayBorn}</span>
          </div>
          
          <div className="flex items-center justify-between bg-destructive/10 rounded-lg p-3">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-destructive" />
              <span className="text-sm">نبضات القلب</span>
            </div>
            <span className="font-bold text-destructive">{ageDetails.heartbeats.toLocaleString()}</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default AgeCalculator;
