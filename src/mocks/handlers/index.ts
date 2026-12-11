import { githubHandlers } from './github';
import { npmHandlers } from './npm';

export const handlers = [...githubHandlers, ...npmHandlers];
