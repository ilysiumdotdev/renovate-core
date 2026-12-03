import type { PackageRule } from 'renovate/dist/config/types.js';

export const globalRules: PackageRule[] = [
  {
    description: 'Allow pull requests for major updates',
    matchUpdateTypes: ['major'],
    dependencyDashboardApproval: false,
  },
];
