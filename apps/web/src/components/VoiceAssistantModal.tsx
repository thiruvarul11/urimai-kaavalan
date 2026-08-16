import React, { useState } from 'react';
import { Mic, MicOff, Volume2, Square, RefreshCw, X, Globe, Sparkles, AlertCircle } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { SupportedLanguage } from '@urimai-kaavalan/types';

interface VoiceAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VoiceAssistantModal: React.FC<VoiceAssistantModalProps> = ({ isOpen, onClose }) => {
  const { language, setLanguage, t, languageOptions } = useLanguage();
  const [status, setStatus] = useState<'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING'>('IDLE');
  const [transcript, setTranscript] = useState('');
  const [responseText, setResponseText] = useState('');

  if (!isOpen) return null;

  const handleStartListening = () => {
    setStatus('LISTENING');
    setTranscript('');
    setResponseText('');

    setTimeout(() => {
      setStatus('PROCESSING');
      const sampleQueries: Record<SupportedLanguage, string> = {
        en: 'What are my rights regarding bail under Section 479 BNSS?',
        ta: 'எனது குடும்ப உறுப்பினருக்கு எப்போது பிணை பெற முடியும்?',
        hi: 'धारा 479 बीएनएसएस के तहत जमानत कैसे मिलेगी?',
        te: 'బెయిల్ ఎప్పుడు లభిస్తుంది?',
        kn: 'ಜಾಮೀನು ಪಡೆಯುವುದು ಹೇಗೆ?',
        ml: 'ജാമ്യം എപ്പോൾ ലഭിക്കും?',
        bn: 'জামিন কিভাবে পাব?',
        mr: 'जामीन कधी मिळेल?',
        gu: 'જામીન ક્યારે મળશે?',
        pa: 'ਜ਼ਮਾਨਤ ਕਦੋਂ ਮਿਲੇਗੀ?',
      };
      const query = sampleQueries[language] || sampleQueries.en;
      setTranscript(query);

      setTimeout(() => {
        setStatus('SPEAKING');
        if (language === 'ta') {
          setResponseText('BNSS பிரிவு 479 இன் கீழ், முதல் முறை குற்றம் சாட்டப்பட்ட விசாரணை கைதி அதிகபட்ச தண்டனையில் 1/3 பங்கு நிறைவு செய்தால் பிணை பெற தகுதியுடையவர்.');
        } else if (language === 'hi') {
          setResponseText('धारा 479 बीएनएसएस के तहत, पहली बार के विचाराधीन कैदी अधिकतम सजा का 1/3 हिस्सा पूरा करने पर जमानत के हकदार हैं।');
        } else {
          setResponseText('Under Section 479 BNSS, a first-time undertrial prisoner is entitled to mandatory statutory bail after completing 1/3rd of the maximum sentence.');
        }
      }, 1200);
    }, 1500);
  };

  const handleStop = () => {
    setStatus('IDLE');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500/20 text-amber-400 rounded-lg">
              <Mic className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white">{t('voice.title')}</h3>
              <p className="text-[10px] text-amber-400 flex items-center space-x-1">
                <Sparkles className="w-3 h-3" />
                <span>Multi-Lingual Voice AI — Indian Languages</span>
              </p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Language Selection Row */}
        <div className="flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
          <span className="text-slate-400 font-semibold flex items-center space-x-1">
            <Globe className="w-4 h-4 text-amber-400" />
            <span>Spoken Language:</span>
          </span>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value as SupportedLanguage)}
            className="bg-slate-800 text-amber-400 font-bold border border-slate-700 rounded-lg px-2.5 py-1 text-xs focus:outline-none"
          >
            {languageOptions.map((opt) => (
              <option key={opt.code} value={opt.code}>
                {opt.flag} {opt.nativeName} ({opt.name})
              </option>
            ))}
          </select>
        </div>

        {/* Interactive Mic Visualization Circle */}
        <div className="flex flex-col items-center justify-center py-6 space-y-4">
          <button
            onClick={status === 'IDLE' ? handleStartListening : handleStop}
            className={`relative p-6 rounded-full transition-all duration-300 shadow-2xl flex items-center justify-center ${
              status === 'LISTENING'
                ? 'bg-red-600 text-white animate-pulse ring-8 ring-red-500/30'
                : status === 'PROCESSING'
                ? 'bg-amber-600 text-slate-950 animate-bounce ring-8 ring-amber-500/30'
                : status === 'SPEAKING'
                ? 'bg-emerald-600 text-white ring-8 ring-emerald-500/30'
                : 'bg-amber-600 hover:bg-amber-500 text-slate-950'
            }`}
          >
            {status === 'LISTENING' ? (
              <MicOff className="w-10 h-10" />
            ) : status === 'SPEAKING' ? (
              <Volume2 className="w-10 h-10 animate-pulse" />
            ) : (
              <Mic className="w-10 h-10" />
            )}
          </button>

          <span className="text-xs font-bold text-slate-300">
            {status === 'IDLE' && t('voice.speak')}
            {status === 'LISTENING' && t('voice.listening')}
            {status === 'PROCESSING' && 'Analyzing Speech...'}
            {status === 'SPEAKING' && t('voice.speaking')}
          </span>
        </div>

        {/* Live Speech & Response Box */}
        {transcript && (
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3 text-xs">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400">Transcribed Voice Speech:</span>
              <p className="text-white font-medium italic mt-0.5 font-tamil">"{transcript}"</p>
            </div>

            {responseText && (
              <div className="pt-2 border-t border-slate-800 space-y-1">
                <span className="text-[10px] uppercase font-bold text-amber-400">AI Audio Answer:</span>
                <p className="text-slate-200 font-semibold font-tamil">{responseText}</p>
              </div>
            )}
          </div>
        )}

        {/* Controls Row */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
          <button
            onClick={handleStartListening}
            className="px-3.5 py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold rounded-lg flex items-center space-x-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>{t('voice.retry')}</span>
          </button>

          {status !== 'IDLE' && (
            <button
              onClick={handleStop}
              className="px-3.5 py-2 bg-red-600/20 hover:bg-red-600/30 text-red-400 border border-red-500/30 font-bold rounded-lg flex items-center space-x-1.5"
            >
              <Square className="w-3.5 h-3.5" />
              <span>{t('voice.stop')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
