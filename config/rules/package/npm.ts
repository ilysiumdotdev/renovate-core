import type { PackageRule } from 'renovate/dist/config/types.js';

export const npmRules: PackageRule[] = [
  {
    description: 'Group Node minor/patch updates',
    matchManagers: ['npm'],
    matchUpdateTypes: ['minor', 'patch'],
    groupName: 'node dependencies',
    groupSlug: 'node-deps',
  },
];
