import React, { useState, useRef, useEffect } from 'react';
import { Language, FarmerProfile, SensorData, HistoryItem } from '../types';
import {
  Mic,
  Square,
  Send,
  Volume2,
  VolumeX,
  Sprout,
  RotateCcw,
  Loader2,
  AlertCircle,
  MessageSquare,
} from 'lucide-react';

interface FarmerAIAssistantProps {
  language: Language;
  farmer: FarmerProfile;
  sensorData: SensorData;
  latestScan?: HistoryItem;
}

interface AssistantMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  lang: Language;
  timestamp: string;
  audioUrl?: string;
}

const copy = {
  en: {
    heading: 'AI Farm Voice Assistant',
    subheading: 'Ask by speaking or typing in English or Kannada — answers can be read aloud clearly.',
    welcome:
      'Hello! I am your tomato farm assistant. You can tap the microphone to speak or tap a question below, and I will explain clearly and read the answer aloud for you.',
    placeholder: 'Type your farm question in English...',
    speakBtn: 'Speak',
    stopMicBtn: 'Stop',
    listening: 'Listening to your voice... tap Stop when finished.',
    transcribing: 'Understanding your voice...',
    thinking: 'Preparing farming advice...',
    listenReply: 'Listen',
    stopAudio: 'Stop',
    loadingAudio: 'Loading voice...',
    autoSpeak: 'Auto-read aloud',
    clearChat: 'New Chat',
    micError: 'Could not access the microphone. Please allow microphone permission in your browser, or type your question below.',
    micUnsupported: 'Voice recording is not supported in this browser. Please type your question or tap a quick question below.',
    sendLabel: 'Send',
    quickLabel: 'Quick questions',
    quickQuestions: [
      'How is my tomato farm condition today?',
      'When should I water my tomatoes?',
      'How do I treat Early Blight on leaves?',
      'What should I do because humidity is high?',
    ],
  },
  kn: {
    heading: 'ಎಐ ಕೃಷಿ ಧ್ವನಿ ಸಹಾಯಕ (AI Voice Assistant)',
    subheading: 'ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಟೈಪ್ ಮಾಡಿ ಕೇಳಿ — ಉತ್ತರವನ್ನು ಧ್ವನಿಯ ಮೂಲಕ ಕೇಳಬಹುದು.',
    welcome:
      'ನಮಸ್ಕಾರ! ನಾನು ನಿಮ್ಮ ಟೊಮೆಟೊ ತೋಟದ ಸಹಾಯಕ. ಮೈಕ್ ಬಟನ್ ಒತ್ತಿ ಕನ್ನಡದಲ್ಲಿ ಮಾತನಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ಪ್ರಶ್ನೆಗಳಲ್ಲಿ ಒಂದನ್ನು ಒತ್ತಿ. ನಾನು ಸರಳವಾಗಿ ವಿವರಿಸಿ ಧ್ವನಿಯಲ್ಲಿ ಓದಿ ಹೇಳುತ್ತೇನೆ.',
    placeholder: 'ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆಯನ್ನು ಕನ್ನಡದಲ್ಲಿ ಬರೆಯಿರಿ...',
    speakBtn: 'ಮಾತನಾಡಿ',
    stopMicBtn: 'ನಿಲ್ಲಿಸಿ',
    listening: 'ನಿಮ್ಮ ಧ್ವನಿ ಕೇಳಲಾಗುತ್ತಿದೆ... ಮಾತನಾಡಿದ ನಂತರ ನಿಲ್ಲಿಸಿ ಒತ್ತಿ.',
    transcribing: 'ನಿಮ್ಮ ಧ್ವನಿಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲಾಗುತ್ತಿದೆ...',
    thinking: 'ಕೃಷಿ ಸಲಹೆ ಸಿದ್ಧವಾಗುತ್ತಿದೆ...',
    listenReply: 'ಕೇಳಿ',
    stopAudio: 'ನಿಲ್ಲಿಸಿ',
    loadingAudio: 'ಧ್ವನಿ ಸಿದ್ಧ...',
    autoSpeak: 'ಸ್ವಯಂ ಓದಿ ಹೇಳು',
    clearChat: 'ಹೊಸ ಚಾಟ್',
    micError: 'ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ಸಿಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮೈಕ್ರೋಫೋನ್ ಅನುಮತಿ ನೀಡಿ ಅಥವಾ ಕೆಳಗೆ ಟೈಪ್ ಮಾಡಿ.',
    micUnsupported: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ರೆಕಾರ್ಡಿಂಗ್ ಬೆಂಬಲವಿಲ್ಲ. ದಯವಿಟ್ಟು ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಕೆಳಗಿನ ಪ್ರಶ್ನೆ ಒತ್ತಿ.',
    sendLabel: 'ಕಳುಹಿಸಿ',
    quickLabel: 'ಸುಲಭ ಪ್ರಶ್ನೆಗಳು',
    quickQuestions: [
      'ಇಂದು ನನ್ನ ಟೊಮೆಟೊ ತೋಟದ ಸ್ಥಿತಿ ಹೇಗಿದೆ?',
      'ಟೊಮೆಟೊ ಗಿಡಗಳಿಗೆ ಯಾವಾಗ ನೀರು ಹಾಯಿಸಬೇಕು?',
      'ಎಲೆ ಚುಕ್ಕೆ ರೋಗಕ್ಕೆ ಯಾವ ಔಷಧಿ ಸಿಂಪಡಿಸಬೇಕು?',
      'ಆರ್ದ್ರತೆ ಹೆಚ್ಚಾಗಿರುವುದರಿಂದ ಏನು ಮಾಡಬೇಕು?',
    ],
  },
};

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      const base64 = result.includes(',') ? result.split(',')[1] : result;
      if (base64) resolve(base64);
      else reject(new Error('Failed to read audio recording.'));
    };
    reader.onerror = () => reject(new Error('Failed to read audio recording.'));
    reader.readAsDataURL(blob);
  });
}

function formatTimeNow(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

export const FarmerAIAssistant: React.FC<FarmerAIAssistantProps> = ({
  language,
  farmer,
  sensorData,
  latestScan,
}) => {
  const [assistantLang, setAssistantLang] = useState<Language>(language);
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [inputText, setInputText] = useState('');
  const [autoSpeak, setAutoSpeak] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [speakingMessageId, setSpeakingMessageId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);
  const activeAudioRef = useRef<HTMLAudioElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const c = copy[assistantLang];

  // Keep assistant language synced when the global page language switches
  useEffect(() => {
    setAssistantLang(language);
  }, [language]);

  // Clean up audio & mic streams on unmount
  useEffect(() => {
    return () => {
      if (recordTimerRef.current) window.clearInterval(recordTimerRef.current);
      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (activeAudioRef.current) {
        activeAudioRef.current.pause();
        activeAudioRef.current = null;
      }
    };
  }, []);

  // Scroll to newest message when conversation grows
  useEffect(() => {
    if (messages.length > 0) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [messages.length, isSending, isTranscribing]);

  const stopAudioPlayback = () => {
    if (activeAudioRef.current) {
      activeAudioRef.current.pause();
      activeAudioRef.current.currentTime = 0;
      activeAudioRef.current = null;
    }
    setSpeakingMessageId(null);
  };

  const playAudioDataUrl = (msgId: string, dataUrl: string) => {
    stopAudioPlayback();
    const audio = new Audio(dataUrl);
    activeAudioRef.current = audio;
    setSpeakingMessageId(msgId);
    audio.onended = () => {
      if (activeAudioRef.current === audio) {
        activeAudioRef.current = null;
      }
      setSpeakingMessageId(null);
    };
    audio.onerror = () => {
      if (activeAudioRef.current === audio) {
        activeAudioRef.current = null;
      }
      setSpeakingMessageId(null);
      setErrorMsg(
        assistantLang === 'kn'
          ? 'ಧ್ವನಿಯನ್ನು ಪ್ಲೇ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
          : 'Could not play audio in this browser.'
      );
    };
    audio.play().catch(() => {
      setSpeakingMessageId(null);
      setErrorMsg(
        assistantLang === 'kn'
          ? 'ಧ್ವನಿಯನ್ನು ಕೇಳಲು ದಯವಿಟ್ಟು "ಕೇಳಿ" ಬಟನ್ ಒತ್ತಿ.'
          : 'Tap the Listen button to play the audio reply.'
      );
    });
  };

  const handleSpeakMessage = async (msgId: string, text: string, lang: Language, cachedUrl?: string) => {
    if (speakingMessageId === msgId) {
      stopAudioPlayback();
      return;
    }

    setErrorMsg(null);
    if (cachedUrl) {
      playAudioDataUrl(msgId, cachedUrl);
      return;
    }

    setLoadingAudioId(msgId);
    try {
      const response = await fetch('/api/assistant/speak', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, language: lang }),
      });

      const data = (await response.json()) as { audioBase64?: string; mimeType?: string; error?: string };
      if (!response.ok || !data.audioBase64) {
        throw new Error(data.error || 'Unable to generate speech audio.');
      }

      const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      if (msgId !== 'welcome') {
        setMessages((prev) =>
          prev.map((m) => (m.id === msgId ? { ...m, audioUrl: dataUrl } : m))
        );
      }
      playAudioDataUrl(msgId, dataUrl);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Unable to generate speech audio.';
      setErrorMsg(message);
    } finally {
      setLoadingAudioId(null);
    }
  };

  const sendQuestion = async (rawQuestion: string, forceSpeak = false) => {
    const question = rawQuestion.trim();
    if (!question || isSending) return;

    setErrorMsg(null);
    stopAudioPlayback();
    setInputText('');

    const userMsg: AssistantMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: question,
      lang: assistantLang,
      timestamp: formatTimeNow(),
    };

    const historyPayload = messages.slice(-8).map((m) => ({
      role: m.role,
      text: m.text,
    }));

    setMessages((prev) => [...prev, userMsg]);
    setIsSending(true);

    try {
      const farmContext = {
        farmerName: assistantLang === 'kn' ? farmer.nameKn : farmer.nameEn,
        location: assistantLang === 'kn' ? farmer.locationKn : farmer.locationEn,
        crop: assistantLang === 'kn' ? farmer.cropKn : farmer.cropEn,
        variety: assistantLang === 'kn' ? farmer.varietyKn : farmer.varietyEn,
        farmArea: assistantLang === 'kn' ? farmer.farmAreaKn : farmer.farmAreaEn,
        soilType: assistantLang === 'kn' ? farmer.soilTypeKn : farmer.soilTypeEn,
        soilMoisture: sensorData.soilMoisture,
        temperature: sensorData.temperature,
        humidity: sensorData.humidity,
        soilPh: sensorData.soilPh,
        rainfall: sensorData.rainfall,
        recentIssue: latestScan
          ? `${latestScan.diseaseEn} (${latestScan.severity}, health ${latestScan.cropHealth}/100 on ${latestScan.date})`
          : undefined,
      };

      const response = await fetch('/api/assistant/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: question,
          language: assistantLang,
          history: historyPayload,
          farmContext,
        }),
      });

      const data = (await response.json()) as { reply?: string; error?: string };
      if (!response.ok || !data.reply) {
        throw new Error(data.error || 'Could not reach the farm assistant.');
      }

      const replyMsg: AssistantMessage = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        text: data.reply,
        lang: assistantLang,
        timestamp: formatTimeNow(),
      };

      setMessages((prev) => [...prev, replyMsg]);

      if (autoSpeak || forceSpeak) {
        void handleSpeakMessage(replyMsg.id, replyMsg.text, assistantLang);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Something went wrong. Please try again.';
      setErrorMsg(message);
    } finally {
      setIsSending(false);
    }
  };

  const stopRecordingStream = () => {
    if (recordTimerRef.current) {
      window.clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      mediaStreamRef.current = null;
    }
    setIsRecording(false);
    setRecordingSeconds(0);
  };

  const handleToggleRecording = async () => {
    setErrorMsg(null);
    stopAudioPlayback();

    if (isRecording) {
      mediaRecorderRef.current?.stop();
      return;
    }

    if (typeof navigator === 'undefined' || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      setErrorMsg(c.micUnsupported);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      audioChunksRef.current = [];

      const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const chosenMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
      const recorder = chosenMime ? new MediaRecorder(stream, { mimeType: chosenMime }) : new MediaRecorder(stream);
      mediaRecorderRef.current = recorder;

      recorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const mimeType = recorder.mimeType || 'audio/webm';
        const blob = new Blob(audioChunksRef.current, { type: mimeType });
        stopRecordingStream();

        if (blob.size < 400) {
          setErrorMsg(
            assistantLang === 'kn'
              ? 'ರೆಕಾರ್ಡಿಂಗ್ ತುಂಬಾ ಚಿಕ್ಕದಾಗಿದೆ. ದಯವಿಟ್ಟು ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಹೊತ್ತು ಮಾತನಾಡಿ.'
              : 'Recording was too short. Please hold your voice question a moment longer.'
          );
          return;
        }

        setIsTranscribing(true);
        try {
          const audioBase64 = await blobToBase64(blob);
          const response = await fetch('/api/assistant/transcribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              audioBase64,
              mimeType,
              language: assistantLang,
            }),
          });

          const data = (await response.json()) as { transcript?: string; error?: string };
          if (!response.ok || !data.transcript) {
            throw new Error(data.error || 'Unable to transcribe audio.');
          }

          setIsTranscribing(false);
          await sendQuestion(data.transcript, true);
        } catch (err) {
          setIsTranscribing(false);
          const message = err instanceof Error ? err.message : 'Unable to process voice input.';
          setErrorMsg(message);
        }
      };

      recorder.start();
      setIsRecording(true);
      setRecordingSeconds(0);
      recordTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((s) => {
          if (s >= 29) {
            mediaRecorderRef.current?.stop();
            return 30;
          }
          return s + 1;
        });
      }, 1000);
    } catch {
      stopRecordingStream();
      setErrorMsg(c.micError);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(inputText);
  };

  const handleResetChat = () => {
    stopAudioPlayback();
    setMessages([]);
    setErrorMsg(null);
  };

  const activeBusy = isSending || isTranscribing;

  return (
    <section
      id="farm-voice-assistant"
      className="bg-white dark:bg-neutral-900 rounded-2xl border border-emerald-200/80 dark:border-emerald-900/50 shadow-sm overflow-hidden transition-colors"
    >
      {/* Top Header */}
      <div className="bg-gradient-to-r from-emerald-900 via-emerald-800 to-teal-900 text-white px-5 py-4 sm:px-6 sm:py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="w-11 h-11 rounded-xl bg-lime-400 text-emerald-950 flex items-center justify-center shrink-0 shadow-sm">
            <MessageSquare className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {c.heading}
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-0.5 max-w-2xl">
              {c.subheading}
            </p>
          </div>
        </div>

        {/* Controls: Language Toggle + Auto-Speak + New Chat */}
        <div className="flex flex-wrap items-center gap-2.5">
          {/* Assistant Language Selector */}
          <div
            role="group"
            aria-label="Assistant language"
            className="flex items-center p-1 rounded-xl bg-black/25 border border-white/15 text-xs"
          >
            <button
              type="button"
              onClick={() => {
                stopAudioPlayback();
                setAssistantLang('en');
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                assistantLang === 'en'
                  ? 'bg-lime-400 text-emerald-950 shadow-xs'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => {
                stopAudioPlayback();
                setAssistantLang('kn');
              }}
              className={`px-3 py-1.5 rounded-lg font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                assistantLang === 'kn'
                  ? 'bg-lime-400 text-emerald-950 shadow-xs'
                  : 'text-emerald-100 hover:text-white'
              }`}
            >
              ಕನ್ನಡ
            </button>
          </div>

          {/* Auto-read aloud toggle */}
          <button
            type="button"
            onClick={() => {
              if (autoSpeak) stopAudioPlayback();
              setAutoSpeak((v) => !v);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 border transition-colors whitespace-nowrap cursor-pointer ${
              autoSpeak
                ? 'bg-white/15 border-lime-300/60 text-lime-200'
                : 'bg-black/20 border-white/15 text-emerald-100/80 hover:text-white'
            }`}
          >
            {autoSpeak ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            <span>{c.autoSpeak}</span>
          </button>

          {/* Reset conversation */}
          {messages.length > 0 && (
            <button
              type="button"
              onClick={handleResetChat}
              className="px-3 py-2 rounded-xl text-xs font-semibold bg-black/20 hover:bg-black/35 border border-white/15 text-emerald-100 flex items-center gap-1.5 transition-colors whitespace-nowrap cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{c.clearChat}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Assistant Body */}
      <div className="p-4 sm:p-6 space-y-5">
        {/* Error Notice */}
        {errorMsg && (
          <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 text-xs text-red-700 dark:text-red-300 flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="flex-1 leading-relaxed">{errorMsg}</span>
            <button
              type="button"
              onClick={() => setErrorMsg(null)}
              className="text-red-600 dark:text-red-300 font-semibold hover:underline cursor-pointer shrink-0"
            >
              ×
            </button>
          </div>
        )}

        {/* Chat Transcript Area */}
        <div className="max-h-96 overflow-y-auto pr-1 space-y-4">
          {/* Welcome Message Card */}
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
              <Sprout className="w-4 h-4" />
            </div>
            <div className="flex-1 max-w-3xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/70 rounded-2xl rounded-tl-sm p-4 space-y-3">
              <p className="text-sm text-neutral-800 dark:text-neutral-100 leading-relaxed">
                {c.welcome}
              </p>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => handleSpeakMessage('welcome', c.welcome, assistantLang)}
                  disabled={loadingAudioId === 'welcome'}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer disabled:opacity-70 whitespace-nowrap"
                >
                  {loadingAudioId === 'welcome' ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : speakingMessageId === 'welcome' ? (
                    <Square className="w-3 h-3 fill-current" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {loadingAudioId === 'welcome'
                      ? c.loadingAudio
                      : speakingMessageId === 'welcome'
                      ? c.stopAudio
                      : c.listenReply}
                  </span>
                </button>
                <span className="text-xs text-neutral-500 dark:text-neutral-400">
                  {assistantLang === 'kn' ? 'ಕನ್ನಡ ಧ್ವನಿ ಸಹಾಯಕ' : 'English Voice Guide'}
                </span>
              </div>
            </div>
          </div>

          {/* Conversation Messages */}
          {messages.map((msg) => {
            const isUser = msg.role === 'user';
            const isSpeaking = speakingMessageId === msg.id;
            const isLoadingAudio = loadingAudioId === msg.id;

            if (isUser) {
              return (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-2xl bg-emerald-600 text-white rounded-2xl rounded-tr-sm px-4 py-3 shadow-xs space-y-1">
                    <p className="text-sm leading-relaxed">{msg.text}</p>
                    <span className="block text-[11px] text-emerald-100/80 text-right tabular-nums">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            }

            return (
              <div key={msg.id} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0 mt-0.5">
                  <Sprout className="w-4 h-4" />
                </div>
                <div className="flex-1 max-w-3xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/80 dark:border-neutral-700/70 rounded-2xl rounded-tl-sm p-4 space-y-3">
                  <p className="text-sm text-neutral-800 dark:text-neutral-100 leading-relaxed whitespace-pre-line">
                    {msg.text}
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500 dark:text-neutral-400">
                    <button
                      type="button"
                      onClick={() => handleSpeakMessage(msg.id, msg.text, msg.lang, msg.audioUrl)}
                      disabled={isLoadingAudio}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer disabled:opacity-70 whitespace-nowrap ${
                        isSpeaking
                          ? 'bg-amber-600 hover:bg-amber-500 text-white'
                          : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      {isLoadingAudio ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : isSpeaking ? (
                        <Square className="w-3 h-3 fill-current" />
                      ) : (
                        <Volume2 className="w-3.5 h-3.5" />
                      )}
                      <span>
                        {isLoadingAudio ? c.loadingAudio : isSpeaking ? c.stopAudio : c.listenReply}
                      </span>
                    </button>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{msg.timestamp}</span>
                    {isSpeaking && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-600 dark:text-emerald-400 font-medium">
                          {msg.lang === 'kn' ? 'ಓದಿ ಹೇಳಲಾಗುತ್ತಿದೆ...' : 'Speaking now...'}
                        </span>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Pending States */}
          {(isTranscribing || isSending) && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 flex items-center justify-center shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <div className="bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-700 rounded-2xl rounded-tl-sm px-4 py-3 text-sm text-neutral-600 dark:text-neutral-300">
                {isTranscribing ? c.transcribing : c.thinking}
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Quick Tap Starter Questions */}
        <div className="space-y-2 pt-2 border-t border-neutral-100 dark:border-neutral-800">
          <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 block">
            {c.quickLabel}
          </span>
          <div className="flex flex-wrap gap-2">
            {c.quickQuestions.map((q) => (
              <button
                key={q}
                type="button"
                disabled={activeBusy || isRecording}
                onClick={() => void sendQuestion(q)}
                className="px-3 py-2 rounded-xl text-xs font-medium text-emerald-800 dark:text-emerald-200 bg-emerald-50 dark:bg-emerald-950/50 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-200/80 dark:border-emerald-800/60 transition-colors cursor-pointer disabled:opacity-60 text-left"
              >
                {q}
              </button>
            ))}
          </div>
        </div>

        {/* Voice Recording Banner */}
        {isRecording && (
          <div className="p-3.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800/60 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 text-xs sm:text-sm font-semibold text-red-700 dark:text-red-300">
              <span className="w-3 h-3 rounded-full bg-red-600 animate-pulse shrink-0" />
              <span>{c.listening}</span>
            </div>
            <span className="font-mono text-xs font-bold text-red-700 dark:text-red-300 tabular-nums shrink-0">
              00:{String(recordingSeconds).padStart(2, '0')}
            </span>
          </div>
        )}

        {/* Input Bar: Prominent Voice Mic + Text Box + Send */}
        <form onSubmit={handleFormSubmit} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
          {/* Voice Speak Button */}
          <button
            type="button"
            onClick={() => void handleToggleRecording()}
            disabled={activeBusy}
            className={`min-h-[46px] px-4 py-2.5 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 disabled:opacity-60 whitespace-nowrap ${
              isRecording
                ? 'bg-red-600 hover:bg-red-500 text-white shadow-md shadow-red-600/30'
                : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-sm'
            }`}
          >
            {isRecording ? (
              <>
                <Square className="w-4 h-4 fill-current" />
                <span>{c.stopMicBtn}</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span>{c.speakBtn}</span>
              </>
            )}
          </button>

          {/* Text Question Input */}
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={c.placeholder}
            disabled={activeBusy || isRecording}
            className="flex-1 min-h-[46px] px-4 py-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/80 border border-neutral-300 dark:border-neutral-700 text-sm text-neutral-900 dark:text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-60"
          />

          {/* Send Button */}
          <button
            type="submit"
            disabled={!inputText.trim() || activeBusy || isRecording}
            className="min-h-[46px] px-5 py-2.5 rounded-xl font-semibold text-sm bg-neutral-900 hover:bg-neutral-800 dark:bg-lime-400 dark:hover:bg-lime-300 text-white dark:text-emerald-950 flex items-center justify-center gap-2 transition-colors cursor-pointer shrink-0 disabled:opacity-45 whitespace-nowrap"
          >
            <Send className="w-4 h-4" />
            <span>{c.sendLabel}</span>
          </button>
        </form>
      </div>
    </section>
  );
};
