/** Turns each `## heading` into `### heading` so markdown nests under a page section. */
export function demoteHeadings(markdown: string): string {
  return markdown.replace(/^##(?=\s)/gm, '###');
}
