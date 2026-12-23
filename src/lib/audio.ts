/** Browser speech synthesis for Dutch pronunciation (no network, no API key). */

let cachedVoice: SpeechSynthesisVoice | null | undefined;
let audioContext: AudioContext | null = null;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function pickDutchVoice(): SpeechSynthesisVoice | null {
  if (!isSpeechSupported()) return null;
  if (cachedVoice !== undefined) return cachedVoice;
  const voices = window.speechSynthesis.getVoices();
  const dutch = voices.filter((voice) => voice.lang.toLowerCase().startsWith('nl'));
  cachedVoice =
    dutch.find((voice) => voice.lang.toLowerCase() === 'nl-nl') ??
    dutch.find((voice) => voice.lang.toLowerCase().startsWith('nl')) ??
    null;
  return cachedVoice;
}

export function hasDutchVoice(): boolean {
  return pickDutchVoice() !== null;
}

export function refreshVoices(): void {
  cachedVoice = undefined;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
}

export interface SpeakOptions {
  rate?: number;
  onEnd?: () => void;
  onError?: () => void;
}

export function speakDutch(text: string, options: SpeakOptions = {}): boolean {
  if (!isSpeechSupported() || !text.trim()) return false;
  try {
    window.speechSynthesis.cancel();
    const voice = pickDutchVoice();
    // Long texts are queued line by line: some browsers cut off a single long utterance.
    const lines = text.split('\n').filter((line) => line.trim());
    lines.forEach((line, index) => {
      const utterance = new SpeechSynthesisUtterance(line);
      if (voice) utterance.voice = voice;
      utterance.lang = voice?.lang ?? 'nl-NL';
      utterance.rate = options.rate ?? 0.95;
      utterance.pitch = 1;
      if (options.onEnd && index === lines.length - 1) utterance.onend = () => options.onEnd?.();
      if (options.onError) utterance.onerror = () => options.onError?.();
      window.speechSynthesis.speak(utterance);
    });
    return true;
  } catch {
    options.onError?.();
    return false;
  }
}

export function stopSpeaking(): void {
  if (isSpeechSupported()) window.speechSynthesis.cancel();
}

/** Short UI blips built with the Web Audio API — no audio files needed. */
export function playFeedbackSound(kind: 'correct' | 'incorrect' | 'complete'): void {
  if (typeof window === 'undefined') return;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return;
  try {
    audioContext ??= new Ctor();
    const context = audioContext;
    if (context.state === 'suspended') void context.resume();

    const notes =
      kind === 'correct' ? [523.25, 659.25] : kind === 'complete' ? [523.25, 659.25, 783.99] : [196, 164.81];
    const start = context.currentTime;
    notes.forEach((frequency, index) => {
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = kind === 'incorrect' ? 'sine' : 'triangle';
      oscillator.frequency.value = frequency;
      const noteStart = start + index * 0.09;
      gain.gain.setValueAtTime(0, noteStart);
      gain.gain.linearRampToValueAtTime(0.06, noteStart + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.24);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start(noteStart);
      oscillator.stop(noteStart + 0.26);
    });
  } catch {
    /* audio is a nice-to-have; never block the exercise */
  }
}
