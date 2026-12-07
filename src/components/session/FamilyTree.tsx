import { familyPeople } from '../../content/familyTree';

const CARD_W = 104;
const CARD_H = 64;

const connectors: string[] = [
  // Willem + Els -> Anna
  'M 147 96 V 124 H 92 V 168',
  // Piet + Maria -> Jan and Kees
  'M 587 96 V 132 H 202 V 168',
  'M 587 96 V 132 H 532 V 168',
  // Jan + Anna -> Lisa and Tom
  'M 147 232 V 270 H 82 V 304',
  'M 147 232 V 270 H 202 V 304',
  // Kees + Sanne -> Bram and Eva
  'M 587 232 V 270 H 522 V 304',
  'M 587 232 V 270 H 642 V 304',
];

/**
 * Hand-laid family tree. Cards come from the content file so the diagram and
 * the generated questions can never disagree.
 */
export function FamilyTree({
  question,
  answer,
  revealed,
}: {
  question: string;
  answer?: string;
  revealed?: boolean;
}) {
  const mentioned = familyPeople.find((person) =>
    new RegExp(`\\b${person.name}\\b`).test(question),
  );

  return (
    <div className="thin-scrollbar overflow-x-auto rounded-2xl border border-line bg-surface-2 p-3">
      <svg
        viewBox="0 0 760 400"
        role="img"
        aria-label="Family tree with Willem and Els, Piet and Maria, Anna and Jan, Kees and Sanne, and the children Lisa, Tom, Bram and Eva"
        className="h-auto w-full min-w-[620px]"
      >
        <defs>
          <linearGradient id="familyCard" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--surface)" />
            <stop offset="100%" stopColor="var(--bg-tint)" />
          </linearGradient>
        </defs>

        {/* generation bands */}
        {[16, 152, 288].map((y) => (
          <rect
            key={y}
            x={0}
            y={y}
            width={760}
            height={88}
            rx={12}
            fill="var(--surface-3)"
            opacity={0.35}
          />
        ))}

        {/* couple links */}
        {familyPeople
          .filter((person) => person.spouse && person.gender === 'v')
          .map((person) => {
            const spouse = familyPeople.find((candidate) => candidate.id === person.spouse);
            if (!spouse) return null;
            const left = Math.min(person.x, spouse.x) + CARD_W;
            const right = Math.max(person.x, spouse.x);
            return (
              <line
                key={`couple-${person.id}`}
                x1={left}
                y1={person.y + CARD_H / 2}
                x2={right}
                y2={person.y + CARD_H / 2}
                stroke="var(--line-strong)"
                strokeWidth={2}
              />
            );
          })}

        {/* parent -> child connectors */}
        {connectors.map((path, index) => (
          <path
            key={index}
            d={path}
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth={2}
            strokeLinecap="round"
          />
        ))}

        {familyPeople.map((person) => {
          const isMentioned = mentioned?.id === person.id;
          const isAnswer = revealed && answer === person.name;
          return (
            <g key={person.id}>
              <rect
                x={person.x}
                y={person.y}
                width={CARD_W}
                height={CARD_H}
                rx={12}
                fill="url(#familyCard)"
                stroke={isAnswer ? 'var(--ok)' : isMentioned ? 'var(--brand)' : 'var(--line)'}
                strokeWidth={isAnswer || isMentioned ? 2.5 : 1}
              />
              <circle
                cx={person.x + 20}
                cy={person.y + 22}
                r={11}
                fill={person.gender === 'm' ? 'var(--blue-soft)' : 'var(--brand-soft)'}
              />
              <text
                x={person.x + 20}
                y={person.y + 26.5}
                textAnchor="middle"
                fontSize={11}
                fontWeight={700}
                fill={person.gender === 'm' ? 'var(--blue)' : 'var(--brand)'}
              >
                {person.name.charAt(0)}
              </text>
              <text
                x={person.x + 40}
                y={person.y + 26}
                fontSize={13}
                fontWeight={600}
                fill="var(--ink)"
              >
                {person.name}
              </text>
              <text x={person.x + 14} y={person.y + 48} fontSize={10.5} fill="var(--muted)">
                {person.gender === 'm' ? 'man' : 'vrouw'}
              </text>
              {isAnswer ? (
                <text
                  x={person.x + CARD_W - 12}
                  y={person.y + 48}
                  textAnchor="end"
                  fontSize={10.5}
                  fontWeight={700}
                  fill="var(--ok)"
                >
                  answer
                </text>
              ) : null}
            </g>
          );
        })}
      </svg>
      <p className="px-1 pt-1 text-[10.5px] text-faint">
        Follow the lines to see who belongs to whom. Schoon- marks the in-laws.
      </p>
    </div>
  );
}
