/** A small, fixed family used by the Family & Relationships game. */
import type { FamilyRole } from './types';

export interface FamilyPerson {
  id: string;
  name: string;
  gender: 'm' | 'v';
  role: FamilyRole;
  parents: string[];
  spouse?: string;
  /** Card position in the tree diagram (viewBox 0 0 760 400, cards 104x64). */
  x: number;
  y: number;
}

export const familyPeople: FamilyPerson[] = [
  { id: 'willem', name: 'Willem', gender: 'm', role: 'schoonvader', parents: [], spouse: 'els', x: 40, y: 32 },
  { id: 'els', name: 'Els', gender: 'v', role: 'schoonmoeder', parents: [], spouse: 'willem', x: 150, y: 32 },
  { id: 'piet', name: 'Piet', gender: 'm', role: 'opa', parents: [], spouse: 'maria', x: 480, y: 32 },
  { id: 'maria', name: 'Maria', gender: 'v', role: 'oma', parents: [], spouse: 'piet', x: 590, y: 32 },
  { id: 'anna', name: 'Anna', gender: 'v', role: 'moeder', parents: ['willem', 'els'], spouse: 'jan', x: 40, y: 168 },
  { id: 'jan', name: 'Jan', gender: 'm', role: 'vader', parents: ['piet', 'maria'], spouse: 'anna', x: 150, y: 168 },
  { id: 'kees', name: 'Kees', gender: 'm', role: 'oom', parents: ['piet', 'maria'], spouse: 'sanne', x: 480, y: 168 },
  { id: 'sanne', name: 'Sanne', gender: 'v', role: 'tante', parents: [], spouse: 'kees', x: 590, y: 168 },
  { id: 'lisa', name: 'Lisa', gender: 'v', role: 'dochter', parents: ['jan', 'anna'], x: 30, y: 304 },
  { id: 'tom', name: 'Tom', gender: 'm', role: 'zoon', parents: ['jan', 'anna'], x: 150, y: 304 },
  { id: 'bram', name: 'Bram', gender: 'm', role: 'neef', parents: ['kees', 'sanne'], x: 470, y: 304 },
  { id: 'eva', name: 'Eva', gender: 'v', role: 'nicht', parents: ['kees', 'sanne'], x: 590, y: 304 },
];

export const familyByName = new Map(familyPeople.map((person) => [person.id, person]));

const byId = (id: string): FamilyPerson | undefined => familyByName.get(id);

function parentsOf(id: string): FamilyPerson[] {
  return (byId(id)?.parents ?? []).map((parent) => byId(parent)).filter(Boolean) as FamilyPerson[];
}

function childrenOf(id: string): FamilyPerson[] {
  return familyPeople.filter((person) => person.parents.includes(id));
}

function siblingsOf(id: string): FamilyPerson[] {
  const person = byId(id);
  if (!person) return [];
  return familyPeople.filter(
    (other) =>
      other.id !== id &&
      other.parents.length > 0 &&
      other.parents.every((parent) => person.parents.includes(parent)) &&
      person.parents.length > 0,
  );
}

function spouseOf(id: string): FamilyPerson | undefined {
  const spouse = byId(id)?.spouse;
  return spouse ? byId(spouse) : undefined;
}

function siblingsOfParents(id: string): FamilyPerson[] {
  const result: FamilyPerson[] = [];
  for (const parent of parentsOf(id)) {
    for (const sibling of siblingsOf(parent.id)) result.push(sibling);
    const spouse = spouseOf(parent.id);
    if (spouse) {
      for (const sibling of siblingsOf(spouse.id)) result.push(sibling);
    }
  }
  return result;
}

export interface FamilyQuestionSeed {
  id: string;
  question: string;
  englishQuestion: string;
  answer: string;
  role: FamilyRole;
  roleEnglish: string;
  explanation: string;
  level: 'A1' | 'A2';
}

const roleEnglish: Record<string, string> = {
  moeder: 'mother',
  vader: 'father',
  broer: 'brother',
  zus: 'sister',
  opa: 'grandfather',
  oma: 'grandmother',
  oom: 'uncle',
  tante: 'aunt',
  neef: 'cousin (male)',
  nicht: 'cousin (female)',
  schoonvader: 'father-in-law',
  schoonmoeder: 'mother-in-law',
  man: 'husband',
  vrouw: 'wife',
  dochter: 'daughter',
  zoon: 'son',
};

function explanationFor(role: FamilyRole, person: FamilyPerson, answer: FamilyPerson): string {
  const nl = {
    moeder: `${answer.name} is de moeder van ${person.name}, want ${person.name} is een kind van ${answer.name}.`,
    vader: `${answer.name} is de vader van ${person.name}, want ${person.name} is een kind van ${answer.name}.`,
    broer: `${answer.name} en ${person.name} hebben dezelfde ouders, dus ${answer.name} is de broer van ${person.name}.`,
    zus: `${answer.name} en ${person.name} hebben dezelfde ouders, dus ${answer.name} is de zus van ${person.name}.`,
    opa: `${answer.name} is de vader van een van de ouders van ${person.name}. Daarom is hij de opa van ${person.name}.`,
    oma: `${answer.name} is de moeder van een van de ouders van ${person.name}. Daarom is zij de oma van ${person.name}.`,
    oom: `${answer.name} is de broer van een van de ouders van ${person.name}. In het Nederlands is dat de oom.`,
    tante: `${answer.name} is de zus (of de vrouw van de broer) van een van de ouders van ${person.name}. Dat is de tante.`,
    neef: `${answer.name} is een kind van de oom of tante van ${person.name}. In het Nederlands is dat een neef.`,
    nicht: `${answer.name} is een kind van de oom of tante van ${person.name}. In het Nederlands is dat een nicht.`,
    schoonvader: `${answer.name} is de vader van de partner van ${person.name}. Daarom is hij de schoonvader.`,
    schoonmoeder: `${answer.name} is de moeder van de partner van ${person.name}. Daarom is zij de schoonmoeder.`,
    man: `${answer.name} is de man van ${person.name}.`,
    vrouw: `${answer.name} is de vrouw van ${person.name}.`,
    dochter: `${answer.name} is de dochter van ${person.name}.`,
    zoon: `${answer.name} is de zoon van ${person.name}.`,
  }[role] ?? `${answer.name} is de ${role} van ${person.name}.`;

  return `${nl} The prefix schoon- marks an in-law.`;
}

function buildQuestions(): FamilyQuestionSeed[] {
  const seeds: FamilyQuestionSeed[] = [];
  const push = (
    person: FamilyPerson,
    role: FamilyRole,
    answer: FamilyPerson,
  ): void => {
    // Skip ambiguous questions: exactly one relative must match the role.
    seeds.push({
      id: `fam_${person.id}_${role}`,
      question: `Wie is de ${role} van ${person.name}?`,
      englishQuestion: `Who is ${person.name}'s ${roleEnglish[role] ?? role}?`,
      answer: answer.name,
      role,
      roleEnglish: roleEnglish[role] ?? role,
      explanation: explanationFor(role, person, answer),
      level: role === 'oma' || role === 'opa' || role === 'neef' || role === 'nicht' ? 'A1' : 'A2',
    });
  };

  const targets = ['lisa', 'tom', 'bram', 'eva', 'jan', 'anna'];
  for (const id of targets) {
    const person = byId(id);
    if (!person) continue;

    const parents = parentsOf(id);
    const mother = parents.find((parent) => parent.gender === 'v');
    const father = parents.find((parent) => parent.gender === 'm');
    if (mother) push(person, 'moeder', mother);
    if (father) push(person, 'vader', father);

    const siblings = siblingsOf(id);
    const brother = siblings.find((sibling) => sibling.gender === 'm');
    const sister = siblings.find((sibling) => sibling.gender === 'v');
    if (brother) push(person, 'broer', brother);
    if (sister) push(person, 'zus', sister);

    const grandparents = parents.flatMap((parent) => parentsOf(parent.id));
    const grandpa = grandparents.find((grandparent) => grandparent.gender === 'm');
    const grandma = grandparents.find((grandparent) => grandparent.gender === 'v');
    if (grandpa) push(person, 'opa', grandpa);
    if (grandma) push(person, 'oma', grandma);

    const uncles = siblingsOfParents(id);
    const uncle = uncles.find((relative) => relative.gender === 'm');
    const aunt = uncles.find((relative) => relative.gender === 'v');
    if (uncle) push(person, 'oom', uncle);
    if (aunt) push(person, 'tante', aunt);

    const cousins = uncles.flatMap((uncleOrAunt) => childrenOf(uncleOrAunt.id)).filter(
      (cousin) => !person.parents.includes(cousin.id),
    );
    const maleCousin = cousins.find((cousin) => cousin.gender === 'm');
    const femaleCousin = cousins.find((cousin) => cousin.gender === 'v');
    if (maleCousin) push(person, 'neef', maleCousin);
    if (femaleCousin) push(person, 'nicht', femaleCousin);

    const spouse = spouseOf(id);
    if (spouse) {
      push(person, spouse.gender === 'm' ? 'man' : 'vrouw', spouse);
      const fatherInLaw = parentsOf(spouse.id).find((parent) => parent.gender === 'm');
      const motherInLaw = parentsOf(spouse.id).find((parent) => parent.gender === 'v');
      if (fatherInLaw) push(person, 'schoonvader', fatherInLaw);
      if (motherInLaw) push(person, 'schoonmoeder', motherInLaw);
    }
  }

  return seeds;
}

export const familyQuestions: FamilyQuestionSeed[] = buildQuestions();
