import type { PackageRule } from 'renovate/dist/config/types.js';

export const globalRules: PackageRule[] = [
  {
    description: 'Require dependency dashboard approval for major updates',
    matchUpdateTypes: ['major'],
    dependencyDashboardApproval: true,
  },
];
