import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Video, Circle, Square, Download, Monitor, Camera, Mic, MicOff } from 'lucide-react';

const ScreenRecorder = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [recordedBlob, setRecordedBlob] = useState<Blob | null>(null);
  const [recordingTime, setRecordingTime] = useState(0);
  const [includeAudio, setIncludeAudio] = useState(true);
  const [error, setError] = useState('');
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };
  
  const startRecording = async () => {
    try {
      setError('');
      const displayStream = await navigator.mediaDevices.getDisplayMedia({
        video: true,
        audio: includeAudio,
      });
      
      let combinedStream = displayStream;
      
      if (includeAudio) {
        try {
          const audioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          const audioTrack = audioStream.getAudioTracks()[0];
          combinedStream = new MediaStream([
            ...displayStream.getVideoTracks(),
            audioTrack,
          ]);
        } catch {
          // Continue without mic audio
        }
      }
      
      const mediaRecorder = new MediaRecorder(combinedStream);
      mediaRecorderRef.current = mediaRecorder;
      chunksRef.current = [];
      
      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunksRef.current.push(e.data);
        }
      };
      
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunksRef.current, { type: 'video/webm' });
        setRecordedBlob(blob);
        combinedStream.getTracks().forEach(track => track.stop());
      };
      
      displayStream.getVideoTracks()[0].onended = () => {
        stopRecording();
      };
      
      mediaRecorder.start();
      setIsRecording(true);
      setRecordedBlob(null);
      setRecordingTime(0);
      
      timerRef.current = setInterval(() => {
        setRecordingTime(t => t + 1);
      }, 1000);
      
    } catch (err: any) {
      setError('تعذر الوصول إلى الشاشة. يرجى السماح بالإذن.');
    }
  };
  
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };
  
  const downloadRecording = () => {
    if (!recordedBlob) return;
    const url = URL.createObjectURL(recordedBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `recording-${Date.now()}.webm`;
    link.click();
    URL.revokeObjectURL(url);
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass rounded-2xl p-6"
    >
      <h3 className="font-orbitron text-lg text-primary flex items-center gap-2 mb-4">
        <Video className="w-5 h-5" />
        تسجيل الشاشة
      </h3>
      
      <div className="flex justify-center mb-6">
        <div className="relative">
          <div className={`w-32 h-32 rounded-full flex items-center justify-center ${
            isRecording ? 'bg-destructive/20 animate-pulse' : 'bg-muted/30'
          }`}>
            <Monitor className={`w-12 h-12 ${isRecording ? 'text-destructive' : 'text-muted-foreground'}`} />
          </div>
          {isRecording && (
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="absolute top-2 right-2 w-4 h-4 rounded-full bg-destructive"
            />
          )}
        </div>
      </div>
      
      {isRecording && (
        <div className="text-center mb-4">
          <div className="text-3xl font-mono font-bold text-destructive">
            {formatTime(recordingTime)}
          </div>
          <div className="text-sm text-muted-foreground">جاري التسجيل...</div>
        </div>
      )}
      
      {error && (
        <div className="text-center text-destructive text-sm mb-4">{error}</div>
      )}
      
      <div className="flex items-center justify-center gap-4 mb-4">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIncludeAudio(!includeAudio)}
          className={`p-3 rounded-full ${includeAudio ? 'bg-primary text-primary-foreground' : 'bg-muted/30'}`}
        >
          {includeAudio ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
        </motion.button>
      </div>
      
      <div className="flex gap-2">
        {!isRecording ? (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={startRecording}
            className="flex-1 py-3 rounded-lg bg-destructive text-destructive-foreground flex items-center justify-center gap-2 font-bold"
          >
            <Circle className="w-5 h-5 fill-current" />
            بدء التسجيل
          </motion.button>
        ) : (
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={stopRecording}
            className="flex-1 py-3 rounded-lg bg-muted/50 flex items-center justify-center gap-2 font-bold"
          >
            <Square className="w-5 h-5 fill-current" />
            إيقاف
          </motion.button>
        )}
      </div>
      
      {recordedBlob && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4"
        >
          <video
            src={URL.createObjectURL(recordedBlob)}
            controls
            className="w-full rounded-lg mb-2"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={downloadRecording}
            className="w-full py-2 rounded-lg bg-neon-green/20 text-neon-green flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4" />
            تحميل التسجيل
          </motion.button>
        </motion.div>
      )}
    </motion.div>
  );
};

export default ScreenRecorder;
