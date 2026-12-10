'use client';

import { createContext, use, useState } from 'react';
import { flowSteps, type FlowStep } from './flow-steps';

interface FlowSelection {
  step: FlowStep;
  select: (name: string) => void;
}

const FlowSelectionContext = createContext<FlowSelection | null>(null);

export function FlowSelectionProvider({ children }: { children: React.ReactNode }) {
  const [name, setName] = useState(flowSteps[0]?.name);
  const step = flowSteps.find((candidate) => candidate.name === name) ?? flowSteps[0];

  function select(next: string) {
    if (flowSteps.some((candidate) => candidate.name === next)) {
      setName(next);
    }
  }

  if (!step) {
    return null;
  }

  return <FlowSelectionContext value={{ step, select }}>{children}</FlowSelectionContext>;
}

export function useFlowSelection() {
  const selection = use(FlowSelectionContext);
  if (!selection) {
    throw new Error('useFlowSelection needs a FlowSelectionProvider');
  }
  return selection;
}
