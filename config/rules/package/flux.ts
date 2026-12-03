import type { PackageRule } from 'renovate/dist/config/types.js';

export const fluxRules: PackageRule[] = [
  {
    description: 'Flux helm updates',
    matchManagers: ['flux'],
    matchDepTypes: ['helm'],
  },
];
