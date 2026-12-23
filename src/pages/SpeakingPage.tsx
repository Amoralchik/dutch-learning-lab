import { useMemo, useState } from 'react';
import { ArrowRight, Mic, RotateCcw, Square } from 'lucide-react';
import { allVocabulary } from '../content';
import { useAppState } from '../lib/store';
import { mulberry32, shuffle } from '../lib/utils';
import { stopSpeaking } from '../lib/audio';
import { isRecordingSupported, useRecorder } from '../lib/useRecorder';
import { AudioButton, VoiceNotice } from '../components/ui/AudioButton';
import { Segmented } from '../components/ui/Segmented';
import { Button, Card, EmptyState, PageHeader } from '../components/ui/primitives';

type Source = 'sentences' | 'words' | 'starred';

const ROUND = 10;

export function SpeakingPage() {
  const state = useAppState();
  const [source, setSource] = useState<Source>('sentences');
  const [seed, setSeed] = useState(() => Date.now());
  /** Positions still to say; "Again" moves the current one to the end. */
  const [queue, setQueue] = useState<number[]>(() => Array.from({ length: ROUND }, (_, index) => index));
  const recorder = useRecorder();
  const { starred } = state;
  const level = state.profile.level;

  const items = useMemo(() => {
    const pool = allVocabulary.filter((word) =>
      source === 'starred'
        ? starred.includes(word.id)
        : (level !== 'A1' || word.level === 'A1') && (source === 'words' || Boolean(word.example.nl)),
    );
    return shuffle(pool, mulberry32(seed))
      .slice(0, ROUND)
      .map((word) =>
        source === 'words' || !word.example.nl
          ? { nl: word.dutch, en: word.english }
          : { nl: word.example.nl, en: word.example.en },
      );
  }, [source, seed, level, starred]);

  const remaining = queue.filter((index) => index < items.length);
  const current = remaining.length ? items[remaining[0]!] : undefined;

  const restart = (next: Source = source) => {
    stopSpeaking();
    recorder.discard();
    setSource(next);
    setSeed(Date.now());
    setQueue(Array.from({ length: ROUND }, (_, index) => index));
  };

  const move = (again: boolean) => {
    stopSpeaking();
    recorder.discard();
    setQueue(again ? [...remaining.slice(1), remaining[0]!] : remaining.slice(1));
  };

  return (
    <div className="space-y-5">
      <PageHeader
        eyebrow="Practice"
        title="Speaking"
        description="Listen to the sentence, record yourself, and play both. Your own ear is the judge: nothing here is scored."
      />
      <Segmented
        label="What to say"
        value={source}
        onChange={(value) => restart(value)}
        options={[
          { value: 'sentences', label: 'Sentences' },
          { value: 'words', label: 'Words' },
          { value: 'starred', label: 'Starred' },
        ]}
      />
      <VoiceNotice />

      {!items.length ? (
        <EmptyState
          icon={<Mic className="h-5 w-5" />}
          title="No starred words"
          description="Star words in the vocabulary to practise saying them here."
        />
      ) : !current ? (
        <EmptyState
          icon={<Mic className="h-5 w-5" />}
          title="Round finished"
          description={`You said all ${items.length}.`}
          action={
            <Button onClick={() => restart()}>
              Another round <ArrowRight className="h-4 w-4" />
            </Button>
          }
        />
      ) : (
        <Card className="p-5 sm:p-7">
          <p className="label-mono text-faint">{remaining.length} to go</p>
          <p lang="nl" className="mt-3 text-[26px] leading-snug text-ink" data-testid="speaking-text">
            {current.nl}
          </p>
          <p className="mt-1 text-[14px] text-muted">{current.en}</p>

          <div className="mt-6 flex flex-wrap items-center gap-2">
            <AudioButton key={current.nl} text={current.nl} label="Hear the example" size="md" />
            {!isRecordingSupported() ? (
              <p className="text-[13px] text-warn">This browser cannot record audio. Say it aloud after the example.</p>
            ) : recorder.status === 'recording' ? (
              <Button variant="danger" onClick={recorder.stop} data-testid="stop-recording">
                <Square className="h-4 w-4" /> Stop recording
              </Button>
            ) : (
              <Button
                onClick={() => {
                  // Otherwise the example ends up in your recording.
                  stopSpeaking();
                  void recorder.start();
                }}
                disabled={recorder.status === 'starting'}
                data-testid="start-recording"
              >
                <Mic className="h-4 w-4" /> {recorder.url ? 'Record again' : 'Record yourself'}
              </Button>
            )}
          </div>

          <div role="status" className="mt-3 text-[13px]">
            {recorder.status === 'recording' ? <p className="text-danger">Recording. Say the sentence now.</p> : null}
            {recorder.status === 'denied' ? (
              <p className="text-warn">
                The browser blocked the microphone. Allow it in the site settings next to the address bar, then try again.
              </p>
            ) : null}
            {recorder.status === 'error' ? (
              <p className="text-warn">Recording did not start. Check that a microphone is connected.</p>
            ) : null}
          </div>

          {recorder.url ? (
            <div className="mt-3">
              <p className="mb-1 text-[12px] text-muted">Your recording</p>
              <audio controls src={recorder.url} className="w-full max-w-md" data-testid="own-recording" />
            </div>
          ) : null}

          <div className="mt-6 flex flex-wrap gap-2 border-t border-line pt-4">
            <Button variant="secondary" onClick={() => move(true)} disabled={remaining.length < 2}>
              <RotateCcw className="h-4 w-4" /> Again later
            </Button>
            <Button onClick={() => move(false)} data-testid="speaking-next">
              Sounds good, next <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </Card>
      )}
      <p className="text-[12px] text-faint">
        Recordings stay in this tab. They are not saved or sent anywhere, and disappear when you move on.
      </p>
    </div>
  );
}
