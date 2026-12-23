import { useCallback, useEffect, useRef, useState } from 'react';

export type RecorderStatus = 'idle' | 'starting' | 'recording' | 'denied' | 'error';

export function isRecordingSupported(): boolean {
  return typeof MediaRecorder !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);
}

/** Longer recordings stop by themselves, so a forgotten microphone does not stay open. */
const MAX_MS = 30_000;

/**
 * Records one clip at a time. The audio only ever exists as an object URL in
 * this tab: it is never stored or sent, and it is released when replaced.
 */
export function useRecorder() {
  const [status, setStatus] = useState<RecorderStatus>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const urlRef = useRef<string | null>(null);
  /** Identifies the current take; results of a discarded take are ignored. */
  const take = useRef(0);

  const release = useCallback(() => {
    if (urlRef.current) URL.revokeObjectURL(urlRef.current);
    urlRef.current = null;
  }, []);

  /** Drops the clip and closes the microphone. */
  const discard = useCallback(() => {
    take.current += 1;
    const active = recorder.current;
    recorder.current = null;
    if (active && active.state !== 'inactive') active.stop();
    release();
    setUrl(null);
    setStatus('idle');
  }, [release]);

  const start = useCallback(async () => {
    discard();
    const id = take.current;
    setStatus('starting');
    let stream: MediaStream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (error) {
      if (id === take.current) {
        setStatus(error instanceof DOMException && error.name === 'NotAllowedError' ? 'denied' : 'error');
      }
      return;
    }
    const closeMicrophone = () => stream.getTracks().forEach((track) => track.stop());
    if (id !== take.current) {
      closeMicrophone();
      return;
    }
    try {
      const chunks: Blob[] = [];
      const next = new MediaRecorder(stream);
      const timer = setTimeout(() => next.state !== 'inactive' && next.stop(), MAX_MS);
      next.ondataavailable = (event) => chunks.push(event.data);
      next.onstop = () => {
        clearTimeout(timer);
        closeMicrophone();
        if (id !== take.current) return;
        urlRef.current = URL.createObjectURL(new Blob(chunks, { type: next.mimeType }));
        setUrl(urlRef.current);
        setStatus('idle');
      };
      recorder.current = next;
      next.start();
      setStatus('recording');
    } catch {
      closeMicrophone();
      setStatus('error');
    }
  }, [discard]);

  const stop = useCallback(() => {
    if (recorder.current?.state === 'recording') recorder.current.stop();
  }, []);

  useEffect(
    () => () => {
      take.current += 1;
      if (recorder.current && recorder.current.state !== 'inactive') recorder.current.stop();
      release();
    },
    [release],
  );

  return { status, url, start, stop, discard };
}
