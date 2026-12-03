import type { PackageRule } from 'renovate/dist/config/types.js';

export const dockerRules: PackageRule[] = [
  {
    description: 'Group Docker image minor/patch/digest updates',
    matchManagers: ['dockerfile'],
    matchUpdateTypes: ['minor', 'patch', 'digest'],
    groupName: 'docker images',
    groupSlug: 'docker-images',
    pinDigests: true,
  },
  {
    description: 'Group Docker Compose image minor/patch/digest updates',
    matchManagers: ['docker-compose'],
    matchUpdateTypes: ['minor', 'patch', 'digest'],
    groupName: 'docker compose images',
    groupSlug: 'docker-compose-images',
    pinDigests: true,
  },
  {
    description: 'GitHub Actions docker image updates',
    matchManagers: ['github-actions'],
    matchDepTypes: ['docker', 'container', 'service'],
    matchUpdateTypes: ['minor', 'patch', 'digest'],
    pinDigests: true,
  },
  {
    description: 'Helm values image updates',
    matchManagers: ['helm-values'],
    matchDatasources: ['docker'],
    matchUpdateTypes: ['minor', 'patch', 'digest'],
    pinDigests: true,
  },
  {
    description: 'Pin Docker images to immutable digests',
    matchDatasources: ['docker'],
    matchUpdateTypes: ['pinDigest'],
    groupName: 'docker digests',
    groupSlug: 'docker-deps-pins',
    pinDigests: true,
    commitMessageAction: 'pin',
    commitMessageTopic: '{{#if isGroup}}{{{groupName}}}{{else}}{{{depName}}}{{/if}}',
    commitMessageExtra: '{{#if isGroup}}{{else}}to {{{newDigestShort}}}{{/if}}',
  },
];
