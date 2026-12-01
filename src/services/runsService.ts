
import type { Run } from '../types/run';
import { mockRuns } from '../data/mockRuns';

export const getRuns = (): Promise<Run[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockRuns);
    }, 1000);
  });
};
