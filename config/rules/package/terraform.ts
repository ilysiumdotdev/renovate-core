import type { PackageRule } from 'renovate/dist/config/types.js';

export const terraformRules: PackageRule[] = [
  {
    description: 'Group Terraform minor/patch updates',
    matchManagers: ['terraform'],
    matchUpdateTypes: ['minor', 'patch'],
    groupName: 'terraform dependencies',
    groupSlug: 'terraform-deps',
    commitMessageExtra: '{{#if isGroup}}{{else}}to {{{newVersion}}}{{/if}}',
  },
];
