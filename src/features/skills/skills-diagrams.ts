import { mermaidBlocks } from '@/features/markdown';
import fs from 'node:fs';
import path from 'node:path';

export function getSkillsDiagrams() {
  const file = path.join(process.cwd(), 'content', 'skills-diagrams.md');
  return mermaidBlocks(fs.readFileSync(file, 'utf8'));
}
