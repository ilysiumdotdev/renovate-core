import type { PackageRule } from 'renovate/dist/config/types.js';

export const pythonRules: PackageRule[] = [
  {
    description: 'Group Python minor/patch updates',
    matchManagers: ['pip_requirements', 'pep621'],
    matchUpdateTypes: ['minor', 'patch'],
    groupName: 'python dependencies',
    groupSlug: 'python-deps',
  },
];
