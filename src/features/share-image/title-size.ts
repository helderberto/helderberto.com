import { TITLE_MIN_SIZE, TITLE_STEPS } from './share-tokens';

export function titleSize(title: string) {
  const step = TITLE_STEPS.find(({ maxLength }) => title.length <= maxLength);

  return step ? step.size : TITLE_MIN_SIZE;
}
