import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, Loader2 } from 'lucide-react';
import { hasDutchVoice, isSpeechSupported, speakDutch, stopSpeaking } from '../../lib/audio';
import { useAppState } from '../../lib/store';
import { cn } from '../../lib/utils';
import { Button } from './primitives';

export function AudioButton({
  text,
  label = 'Play Dutch audio',
  className,
  variant = 'secondary',
  size = 'sm',
  autoPlay = false,
}: {
  text: string;
  label?: string;
  className?: string;
  variant?: 'secondary' | 'ghost' | 'soft';
  size?: 'sm' | 'md';
  autoPlay?: boolean;
}) {
  const [state, setState] = useState<'idle' | 'playing'>('idle');
  const supported = isSpeechSupported();
  const playedRef = useRef(false);
  const rate = useAppState().settings.speechRate;

  useEffect(() => {
    if (!autoPlay || playedRef.current || !supported) return;
    playedRef.current = true;
    setState('playing');
    speakDutch(text, { rate, onEnd: () => setState('idle'), onError: () => setState('idle') });
  }, [autoPlay, supported, text]);

  useEffect(() => () => stopSpeaking(), []);

  if (!supported) {
    return (
      <span
        className={cn('inline-flex items-center gap-2 text-xs text-faint', className)}
        title="This browser does not support speech synthesis."
      >
        <VolumeX className="h-3.5 w-3.5" /> Audio unavailable
      </span>
    );
  }

  return (
    <Button
      variant={variant}
      size={size}
      className={className}
      aria-label={state === 'playing' ? 'Playing audio' : label}
      onClick={() => {
        if (state === 'playing') {
          stopSpeaking();
          setState('idle');
          return;
        }
        setState('playing');
        const ok = speakDutch(text, {
          rate,
          onEnd: () => setState('idle'),
          onError: () => setState('idle'),
        });
        if (!ok) setState('idle');
      }}
    >
      {state === 'playing' ? (
        <Loader2 className="h-4 w-4 animate-spin" />
      ) : (
        <Volume2 className="h-4 w-4" />
      )}
      <span>{state === 'playing' ? 'Playing…' : 'Listen'}</span>
    </Button>
  );
}

export function VoiceNotice({ className }: { className?: string }) {
  const [hasVoice, setHasVoice] = useState<boolean | null>(null);

  useEffect(() => {
    if (!isSpeechSupported()) {
      setHasVoice(false);
      return;
    }
    const check = () => setHasVoice(hasDutchVoice());
    check();
    const timer = setTimeout(check, 400);
    window.speechSynthesis?.addEventListener?.('voiceschanged', check);
    return () => {
      clearTimeout(timer);
      window.speechSynthesis?.removeEventListener?.('voiceschanged', check);
    };
  }, []);

  if (hasVoice !== false) return null;

  return (
    <p className={cn('rounded-xl border border-warn/30 bg-warn-soft px-3 py-2 text-xs text-warn', className)}>
      No Dutch voice is installed in this browser. Listening exercises will use the system voice and
      may sound off — install a Dutch (nl-NL) voice in your operating system for a better accent.
    </p>
  );
}
