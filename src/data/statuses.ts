/**
 * Utviklingsstatuser. Et produkts status endres ved å bytte `status`-feltet
 * i src/data/projects.ts til en av nøklene under.
 *
 * - `inLab`: produktet vises i Laboratoriet.
 * - `inProgress`: produktet vises under filteret «Under utvikling».
 * - `tone`: fargen på statusmerket.
 */

export const statuses = {
  launched: {
    label: "Lansert",
    description: "Offentlig tilgjengelig og i drift.",
    tone: "#34d399",
    inLab: false,
    inProgress: false,
  },
  beta: {
    label: "Beta",
    description: "Tilgjengelig, men fortsatt under utprøving og endring.",
    tone: "#60a5fa",
    inLab: true,
    inProgress: true,
  },
  testing: {
    label: "Testversjon",
    description: "Kan prøves av testere. Ting kan endre seg eller slutte å virke.",
    tone: "#a78bfa",
    inLab: true,
    inProgress: true,
  },
  "in-development": {
    label: "Under utvikling",
    description: "Aktiv utvikling. Ikke offentlig tilgjengelig ennå.",
    tone: "#fbbf24",
    inLab: true,
    inProgress: true,
  },
  prototype: {
    label: "Prototype",
    description: "En tidlig, fungerende skisse for å teste en idé.",
    tone: "#f472b6",
    inLab: true,
    inProgress: true,
  },
  idea: {
    label: "Idéstadiet",
    description: "En idé som er beskrevet, men ikke påbegynt for alvor.",
    tone: "#94a3b8",
    inLab: true,
    inProgress: true,
  },
  paused: {
    label: "Satt på pause",
    description: "Lagt til side for en periode.",
    tone: "#fb923c",
    inLab: true,
    inProgress: false,
  },
  archived: {
    label: "Arkivert",
    description: "Ikke lenger i utvikling. Beholdt som erfaring.",
    tone: "#64748b",
    inLab: true,
    inProgress: false,
  },
} as const;

export type StatusKey = keyof typeof statuses;

export const statusOrder: StatusKey[] = [
  "launched",
  "beta",
  "testing",
  "in-development",
  "prototype",
  "idea",
  "paused",
  "archived",
];
