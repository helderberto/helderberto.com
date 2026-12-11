'use client';

import { createContext, use, useCallback, useMemo, useState } from 'react';
import { flowSteps, type FlowStep } from './flow-steps';

interface FlowSelection {
  step: FlowStep;
  select: (name: string) => void;
}

const FlowSelectionContext = createContext<FlowSelection | null>(null);

interface FlowSelectionProviderProps {
  children: React.ReactNode;
}

export function FlowSelectionProvider({ children }: FlowSelectionProviderProps) {
  const [name, setName] = useState(flowSteps[0]?.name);
  const step = flowSteps.find((candidate) => candidate.name === name) ?? flowSteps[0];

  const select = useCallback((next: string) => {
    if (flowSteps.some((candidate) => candidate.name === next)) {
      setName(next);
    }
  }, []);
  const value = useMemo(() => (step ? { step, select } : null), [step, select]);

  if (!value) {
    return null;
  }

  return <FlowSelectionContext value={value}>{children}</FlowSelectionContext>;
}

export function useFlowSelection() {
  const selection = use(FlowSelectionContext);
  if (!selection) {
    throw new Error('useFlowSelection needs a FlowSelectionProvider');
  }
  return selection;
}
