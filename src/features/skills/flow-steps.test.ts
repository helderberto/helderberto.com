import { describe, expect, it } from 'vitest';
import { flowSteps } from './flow-steps';
import { onRamps } from './on-ramps';

describe('flowSteps', () => {
  it('runs the main flow in order', () => {
    expect(flowSteps.map((step) => step.name)).toEqual([
      'triage',
      'grill',
      'to-spec',
      'to-tickets',
      'build',
      'review',
      'to-pr',
      'retro',
    ]);
  });

  it('gives every step its usage, Next line, and walkthrough excerpt', () => {
    for (const step of flowSteps) {
      expect(step.usage).toMatch(new RegExp(`^/hb:${step.name}\\b`));
      expect(step.next).toMatch(/^Next: /);
      expect(step.transcript[0]).toMatch(new RegExp(`^You: /hb:${step.name}`));
    }
  });

  it('merges every on-ramp onto a step of the flow', () => {
    const names = flowSteps.map((step) => step.name);
    for (const ramp of onRamps) {
      expect(names).toContain(ramp.mergesAt);
    }
  });
});
