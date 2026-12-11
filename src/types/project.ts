export type ProjectTopic = 'agents' | 'react' | 'tooling';

/** The fields of a GitHub REST `GET /repos/{owner}/{repo}` response this site reads. */
export interface GithubRepoDto {
  name: string;
  html_url: string;
  stargazers_count: number;
  language: string | null;
  pushed_at: string;
}

export interface Project {
  name: string;
  description: string;
  url: string;
  topic: ProjectTopic;
  language: string;
  stars: number;
  updated: string;
  downloads: number | null;
}
