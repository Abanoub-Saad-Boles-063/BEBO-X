import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, PartyPopper, Plus, Trash, Clock } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface Event {
  id: number;
  name: string;
  date: Date;
  color: string;
}

const CountdownTimer = () => {
  const [events, setEvents] = useState<Event[]>([
    { id: 1, name: 'رأس السنة الجديدة', date: new Date('2026-01-01'), color: '#00ffff' },
    { id: 2, name: 'عيد الفطر', date: new Date('2026-03-30'), color: '#bf00ff' },
  ]);
  const [newEvent, setNewEvent] = useState({ name: '', date: '' });
  const [now, setNow] = useState(new Date());
  const [showForm, setShowForm] = useState(false);
  
  const colors = ['#00ffff', '#bf00ff', '#ff0080', '#00ff88', '#ff8c00'];
  
  useEffect(() => {
    const interval = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);
  
  const getTimeRemaining = (eventDate: Date) => {
    const diff = eventDate.getTime() - now.getTime();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, passed: true };
    
    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / (1000 * 60)) % 60),
      seconds: Math.floor((diff / 1000) % 60),
      passed: false,
    };
  };
  
  const addEvent = () => {
    if (!newEvent.name || !newEvent.date) return;
    setEvents([
      ...events,
      {
        id: Date.now(),
        name: newEvent.name,
        date: new Date(newEvent.date),
        color: colors[Math.floor(Math.random() * colors.length)],
      },
    ]);
    setNewEvent({ name: '', date: '' });
    setShowForm(false);
  };
  
  const deleteEvent = (id: number) => {
    setEvents(events.filter(e => e.id !== id));
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-orbitron text-lg text-primary flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          العد التنازلي للأحداث
        </h3>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShowForm(!showForm)}
          className="p-2 rounded-full bg-primary text-primary-foreground"
        >
          <Plus className="w-4 h-4" />
        </motion.button>
      </div>
      
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 space-y-2"
          >
            <Input
              value={newEvent.name}
              onChange={(e) => setNewEvent({ ...newEvent, name: e.target.value })}
              placeholder="اسم الحدث..."
              className="bg-space-dark"
            />
            <div className="flex gap-2">
              <Input
                type="datetime-local"
                value={newEvent.date}
                onChange={(e) => setNewEvent({ ...newEvent, date: e.target.value })}
                className="bg-space-dark flex-1"
              />
              <Button onClick={addEvent} className="bg-primary">إضافة</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="space-y-4 max-h-72 overflow-y-auto">
        {events.map((event) => {
          const time = getTimeRemaining(event.date);
          return (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-muted/20 rounded-xl p-4"
              style={{ borderLeft: `4px solid ${event.color}` }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold">{event.name}</span>
                <button onClick={() => deleteEvent(event.id)} className="text-destructive">
                  <Trash className="w-4 h-4" />
                </button>
              </div>
              
              {time.passed ? (
                <div className="flex items-center gap-2 text-neon-green">
                  <PartyPopper className="w-5 h-5" />
                  <span>انتهى الحدث!</span>
                </div>
              ) : (
                <div className="grid grid-cols-4 gap-2 text-center">
                  {[
                    { label: 'يوم', value: time.days },
                    { label: 'ساعة', value: time.hours },
                    { label: 'دقيقة', value: time.minutes },
                    { label: 'ثانية', value: time.seconds },
                  ].map((item) => (
                    <div key={item.label} className="bg-space-dark rounded-lg p-2">
                      <div className="text-xl font-mono font-bold" style={{ color: event.color }}>
                        {String(item.value).padStart(2, '0')}
                      </div>
                      <div className="text-xs text-muted-foreground">{item.label}</div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
};

export default CountdownTimer;
