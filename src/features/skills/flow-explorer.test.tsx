import { act, render, screen, userEvent, within } from '@/lib/testing-library';
import { assert, beforeEach, describe, expect, it } from 'vitest';
import { FlowExplorer } from './flow-explorer';
import { FlowSelectionProvider } from './flow-selection';
import { flowSteps } from './flow-steps';
import { onRamps } from './on-ramps';

function setupExplorer() {
  const user = userEvent.setup();
  render(
    <FlowSelectionProvider>
      <FlowExplorer steps={flowSteps} onRamps={onRamps} />
    </FlowSelectionProvider>,
  );
  return user;
}

function shownPanelTitle() {
  return within(screen.getByRole('tabpanel')).getByRole('heading', {
    level: 3,
  }).textContent;
}

function panelOf(name: string) {
  const index = flowSteps.findIndex((step) => step.name === name);
  const panel = screen.getAllByRole('tabpanel', { hidden: true })[index];
  assert(panel);
  return panel;
}

describe('FlowExplorer', () => {
  beforeEach(() => {
    history.replaceState(null, '', '/skills');
  });

  describe('rendering', () => {
    it('selects the step the url hash links to', () => {
      history.replaceState(null, '', '/skills#flow-tab-review');

      setupExplorer();

      expect(screen.getByRole('tab', { selected: true })).toHaveAccessibleName(/review/);
      expect(shownPanelTitle()).toBe('/hb:review');
    });

    it('lists the eight steps as tabs with triage selected', () => {
      setupExplorer();

      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(8);
      expect(screen.getByRole('tab', { selected: true })).toHaveAccessibleName(/triage/);
      expect(screen.getByRole('tabpanel')).toHaveAccessibleName(/triage/);
    });

    it('ships every panel in the html, hiding the inactive ones', () => {
      setupExplorer();

      expect(screen.getAllByRole('tabpanel', { hidden: true })).toHaveLength(8);
      expect(screen.getAllByRole('tabpanel')).toHaveLength(1);
    });

    it('hides inactive panels until find in page reaches them', () => {
      setupExplorer();

      const inactive = screen
        .getAllByRole('tabpanel', { hidden: true })
        .filter((panel) => panel !== screen.getByRole('tabpanel'));
      expect(inactive).toHaveLength(7);
      inactive.forEach((panel) => {
        expect(panel).toHaveAttribute('hidden', 'until-found');
        expect(panel).not.toHaveAttribute('tabindex');
      });
      expect(screen.getByRole('tabpanel')).not.toHaveAttribute('hidden');
    });

    it('keeps only the selected tab in the tab order', () => {
      setupExplorer();

      const tabIndexes = screen.getAllByRole('tab').map((tab) => tab.getAttribute('tabindex'));
      expect(tabIndexes).toEqual(['0', ...Array(7).fill('-1')]);
    });
  });

  describe('user interactions', () => {
    it('shows a step when its tab is clicked', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('tab', { name: /build/ }));

      expect(screen.getByRole('tab', { name: /build/ })).toHaveAttribute('aria-selected', 'true');
      expect(shownPanelTitle()).toBe('/hb:build');
    });

    it('moves the selection and focus with the arrow keys', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('tab', { name: /triage/ }));
      await user.keyboard('{ArrowRight}');
      expect(screen.getByRole('tab', { name: /grill/ })).toHaveFocus();
      expect(shownPanelTitle()).toBe('/hb:grill');

      await user.keyboard('{ArrowDown}');
      expect(shownPanelTitle()).toBe('/hb:to-spec');

      await user.keyboard('{ArrowLeft}{ArrowUp}');
      expect(screen.getByRole('tab', { name: /triage/ })).toHaveFocus();
      expect(shownPanelTitle()).toBe('/hb:triage');
    });

    it('writes the selected step to the url hash', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('tab', { name: /triage/ }));
      await user.keyboard('{ArrowRight}');

      expect(window.location.hash).toBe('#flow-tab-grill');
    });

    it('selects the step a changed hash links to', async () => {
      setupExplorer();

      window.location.hash = '#flow-tab-to-pr';

      expect(await screen.findByRole('tab', { selected: true, name: /to-pr/ })).toBeInTheDocument();
      expect(shownPanelTitle()).toBe('/hb:to-pr');
    });

    it('selects the step whose panel find in page reveals', () => {
      setupExplorer();
      const panel = panelOf('review');

      act(() => {
        panel.dispatchEvent(new Event('beforematch'));
      });

      expect(screen.getByRole('tab', { selected: true })).toHaveAccessibleName(/review/);
      expect(shownPanelTitle()).toBe('/hb:review');
      expect(panelOf('triage')).toHaveAttribute('hidden', 'until-found');
    });

    it('wraps around at either end', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('tab', { name: /triage/ }));
      await user.keyboard('{ArrowLeft}');
      expect(shownPanelTitle()).toBe('/hb:retro');

      await user.keyboard('{ArrowRight}');
      expect(shownPanelTitle()).toBe('/hb:triage');
    });

    it('jumps to the first and last step with Home and End', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('tab', { name: /review/ }));
      await user.keyboard('{End}');
      expect(screen.getByRole('tab', { name: /retro/ })).toHaveFocus();
      expect(shownPanelTitle()).toBe('/hb:retro');

      await user.keyboard('{Home}');
      expect(screen.getByRole('tab', { name: /triage/ })).toHaveFocus();
      expect(shownPanelTitle()).toBe('/hb:triage');
    });

    it('steps forward and back with the next and previous buttons', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('button', { name: 'Next step' }));
      expect(shownPanelTitle()).toBe('/hb:grill');

      await user.click(screen.getByRole('button', { name: 'Previous step' }));
      expect(shownPanelTitle()).toBe('/hb:triage');
    });

    it('wraps the previous and next buttons around the ends', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('button', { name: 'Previous step' }));
      expect(shownPanelTitle()).toBe('/hb:retro');

      await user.click(screen.getByRole('button', { name: 'Next step' }));
      expect(shownPanelTitle()).toBe('/hb:triage');
    });

    it('selects the step an on-ramp merges at', async () => {
      const user = setupExplorer();

      const [link] = screen.getAllByRole('link', { name: 'Merges at review' });
      assert(link);
      await user.click(link);

      expect(screen.getByRole('tab', { name: /review/ })).toHaveFocus();
      expect(shownPanelTitle()).toBe('/hb:review');
    });
  });

  describe('edge cases', () => {
    it('keeps the selection when the hash links elsewhere', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('tab', { name: /build/ }));
      window.location.hash = '#tdd';
      await screen.findByRole('tab', { selected: true, name: /build/ });

      expect(shownPanelTitle()).toBe('/hb:build');
    });

    it('ignores other keys', async () => {
      const user = setupExplorer();

      await user.click(screen.getByRole('tab', { name: /grill/ }));
      await user.keyboard('a');

      expect(shownPanelTitle()).toBe('/hb:grill');
    });
  });
});
