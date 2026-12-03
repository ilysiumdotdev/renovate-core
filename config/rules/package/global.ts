import type { PackageRule } from 'renovate/dist/config/types';

export const globalRules: PackageRule[] = [
  {
    description: 'Allow pull requests for major updates',
    dependencyDashboardApproval: false,
    automerge: false,
  },
];
