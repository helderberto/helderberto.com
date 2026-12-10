import * as resumeData from '@/features/resume';
import { render, screen } from '@/lib/testing-library';
import { assert, describe, expect, it, vi } from 'vitest';
import { ResumeView } from './resume-view';

const FARFETCH_TECH =
  'TypeScript · React · Redux · Next.js · GraphQL · Node.js · Emotion · Docker · Jenkins';

describe('ResumeView', () => {
  it('shows the name', () => {
    render(<ResumeView />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Helder Burato Berto' }),
    ).toBeInTheDocument();
  });

  it('shows the headline', () => {
    render(<ResumeView />);

    expect(screen.getByText(resumeData.resume.headline)).toBeInTheDocument();
  });

  it('links to email and profiles', () => {
    render(<ResumeView />);

    expect(screen.getByRole('link', { name: 'hello@helderberto.com' })).toHaveAttribute(
      'href',
      'mailto:hello@helderberto.com',
    );
    expect(screen.getByRole('link', { name: 'helderberto.com' })).toHaveAttribute(
      'href',
      'https://helderberto.com',
    );
  });

  it('lists each position of a multi-level job', () => {
    render(<ResumeView />);

    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Senior Software Engineer (SDE IV), Frontend',
      }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', {
        level: 3,
        name: 'Senior Software Engineer (SDE III), Frontend',
      }),
    ).toBeInTheDocument();
  });

  it('shows role and company for single-position jobs', () => {
    render(<ResumeView />);

    expect(
      screen.getByText('FARFETCH · Portugal (Remote) · Jan. 2021 - Jul. 2022'),
    ).toBeInTheDocument();
  });

  it('shows the tech used at a job', () => {
    render(<ResumeView />);

    expect(screen.getByText(FARFETCH_TECH)).toBeInTheDocument();
  });

  it('hides the tech line for jobs without tech', () => {
    const farfetch = resumeData.detailedExperience.find((job) => job.company === 'FARFETCH');
    assert(farfetch);
    vi.spyOn(resumeData, 'detailedExperience', 'get').mockReturnValue([{ ...farfetch, tech: [] }]);
    render(<ResumeView />);

    expect(
      screen.getByText('FARFETCH · Portugal (Remote) · Jan. 2021 - Jul. 2022'),
    ).toBeInTheDocument();
    expect(screen.queryByText(FARFETCH_TECH)).not.toBeInTheDocument();
  });

  it('summarises earlier experience without job headings', () => {
    render(<ResumeView />);

    expect(screen.getByText('Founder & CTO')).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Founder & CTO' })).not.toBeInTheDocument();
  });

  it('lists languages with proficiency', () => {
    render(<ResumeView />);

    expect(
      screen.getByText('Portuguese (Native) · English (Fluent, Professional)'),
    ).toBeInTheDocument();
  });

  it('includes a print button', () => {
    render(<ResumeView />);

    expect(screen.getByRole('button', { name: 'Print / Save as PDF' })).toBeInTheDocument();
  });

  it('leaves home navigation to the site header', () => {
    render(<ResumeView />);

    expect(screen.queryByRole('link', { name: /← helderberto\.com/ })).not.toBeInTheDocument();
  });
});
