import type { ComparisonPanel, Exercise } from '../../content/types';
import { WordIllustration } from '../vocab/WordIllustration';

type Scene = NonNullable<Exercise['scene']>;

const FLOOR = 170;

/**
 * Figure/ground drawing for prepositions of place. Positions are fixed per
 * relation so the picture, not a caption, carries the meaning.
 */
export function PrepositionScene({ scene }: { scene: Scene }) {
  const ground = { x: 160, y: FLOOR, size: 92, opacity: 1 };
  const figure = { x: 160, y: FLOOR, size: 54, opacity: 1, rotate: 0, front: true };
  let ground2: { x: number; y: number; size: number } | null = null;
  let legs = false;

  switch (scene.relation) {
    case 'in':
      figure.y = FLOOR - 26;
      figure.size = 38;
      break;
    case 'op':
      figure.y = FLOOR - 84;
      break;
    case 'onder':
      // Lift the object onto drawn legs so the gap underneath is unmistakable.
      ground.y = FLOOR - 74;
      ground.size = 96;
      figure.size = 38;
      legs = true;
      break;
    case 'naast':
      ground.x = 120;
      figure.x = 214;
      break;
    case 'achter':
      figure.x = 182;
      figure.y = FLOOR - 34;
      figure.size = 46;
      figure.opacity = 0.75;
      figure.front = false;
      break;
    case 'voor':
      ground.y = FLOOR - 22;
      ground.size = 84;
      ground.opacity = 0.7;
      figure.y = FLOOR + 14;
      figure.x = 150;
      figure.size = 64;
      break;
    case 'tussen':
      ground.x = 70;
      ground.size = 76;
      ground2 = { x: 250, y: FLOOR, size: 76 };
      figure.size = 46;
      break;
    case 'boven':
      figure.y = 62;
      figure.size = 46;
      break;
    case 'tegen':
      ground.x = 120;
      figure.x = 186;
      figure.rotate = -18;
      break;
  }

  const figureNode = (
    <text
      x={figure.x}
      y={figure.y}
      fontSize={figure.size}
      textAnchor="middle"
      opacity={figure.opacity}
      transform={figure.rotate ? `rotate(${figure.rotate} ${figure.x} ${figure.y})` : undefined}
    >
      {scene.figure}
    </text>
  );

  return (
    <div className="mx-auto max-w-md border-2 border-ink bg-surface-2">
      <svg viewBox="0 0 320 200" role="img" aria-label="Picture: where is the object?" className="h-auto w-full">
        <line x1="12" y1={FLOOR + 4} x2="308" y2={FLOOR + 4} stroke="var(--line-strong)" strokeOpacity="0.35" strokeWidth="2" />
        {legs ? (
          <g stroke="var(--ink)" strokeWidth="4" strokeLinecap="square">
            <line x1={ground.x - 44} y1={ground.y + 4} x2={ground.x - 44} y2={FLOOR + 3} />
            <line x1={ground.x + 44} y1={ground.y + 4} x2={ground.x + 44} y2={FLOOR + 3} />
            <line x1={ground.x - 48} y1={ground.y + 4} x2={ground.x + 48} y2={ground.y + 4} />
          </g>
        ) : null}
        {figure.front ? null : figureNode}
        <text x={ground.x} y={ground.y} fontSize={ground.size} textAnchor="middle" opacity={ground.opacity}>
          {scene.ground}
        </text>
        {ground2 && scene.ground2 ? (
          <text x={ground2.x} y={ground2.y} fontSize={ground2.size} textAnchor="middle">
            {scene.ground2}
          </text>
        ) : null}
        {figure.front ? figureNode : null}
      </svg>
    </div>
  );
}

export function PictureComparison({ panels }: { panels: ComparisonPanel[] }) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:gap-3">
      {panels.map((panel) => (
        <figure key={panel.label} className="border-2 border-ink bg-surface">
          <WordIllustration glyph={panel.illustration.glyph} palette={panel.illustration.palette} size="hero" caption={panel.label} className="rounded-none border-0 text-[64px] sm:text-[88px]" />
          <figcaption className="border-t-2 border-ink p-2.5">
            <p className="label-mono text-ink" lang="nl">
              {panel.label}
            </p>
            {panel.facts?.length ? (
              <ul className="mt-1 space-y-0.5 text-[13px] text-ink-soft" lang="nl">
                {panel.facts.map((fact) => (
                  <li key={fact}>· {fact}</li>
                ))}
              </ul>
            ) : null}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
