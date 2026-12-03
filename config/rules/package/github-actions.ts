import type { PackageRule } from 'renovate/dist/config/types.js';

export const githubActionsRules: PackageRule[] = [
  {
    description: 'Group GitHub Actions minor/patch/digest updates',
    matchManagers: ['github-actions'],
    matchDepTypes: ['action', 'workflow'],
    matchUpdateTypes: ['minor', 'patch', 'digest'],
    groupName: 'github actions dependencies',
    groupSlug: 'actions-deps',
    pinDigests: true,
  },
  {
    description: 'Ping GitHub Actions dependencies to immutable digests',
    matchManagers: ['github-actions'],
    matchDepTypes: ['action', 'workflow'],
    matchUpdateTypes: ['pinDigest'],
    groupName: 'github actions digests',
    groupSlug: 'actions-digests',
    pinDigests: true,
    commitMessageAction: 'pin',
    commitMessageExtra: '{{#if isGroup}}{{else}}to {{{newDigestShort}}}{{/if}}',
  },
  {
    description: 'Use semver extraction for GitHub Actions version comments',
    matchManagers: ['github-actions'],
    matchDepTypes: ['action', 'workflow'],
    extractVersion: '^(?<version>v?\\d+\\.\\d+\\.\\d+)$',
    versioning: 'regex:^v?(?<major>\\d+)(\\.(?<minor>\\d+)\\.(?<patch>\\d+))?$',
  },
];
