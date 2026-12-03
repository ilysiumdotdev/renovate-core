import type { PackageRule } from 'renovate/dist/config/types';

export const fluxRules: PackageRule[] = [
  {
    description: 'Flux helm updates',
    matchManagers: ['flux'],
    matchDepTypes: ['helm'],
  },
];
