import { getSkillsCatalog, getSkillsDiagrams } from '@/features/skills';
import { SkillsView } from '@/views/skills-view';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Agent Skills',
  description:
    'My SDLC toolbelt for AI coding agents: an eight-step flow from triage to retro, plus the skills around it. Plain Markdown for Claude Code, Codex, Cursor, Copilot, and more.',
  alternates: {
    canonical: '/skills',
  },
};

export default function SkillsPage() {
  return (
    <SkillsView catalog={getSkillsCatalog()} diagrams={getSkillsDiagrams()} />
  );
}
