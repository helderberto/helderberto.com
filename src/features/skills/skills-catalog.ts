import type { SkillsCatalog, SkillsCatalogDto } from '@/types/skills';
import fs from 'node:fs';
import path from 'node:path';
import { toSkillsCatalog } from './catalog-mapper';

export function getSkillsCatalog(): SkillsCatalog {
  const file = path.join(process.cwd(), 'content', 'skills-catalog.json');
  const dto: SkillsCatalogDto = JSON.parse(fs.readFileSync(file, 'utf8'));
  return toSkillsCatalog(dto);
}
