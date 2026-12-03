import { type AllConfig } from 'renovate/dist/config/types.js';

import { dockerRules } from './rules/package/docker.ts';
import { fluxRules } from './rules/package/flux.ts';
import { githubActionsRules } from './rules/package/github-actions.ts';
import { globalRules } from './rules/package/global.ts';
import { npmRules } from './rules/package/npm.ts';
import { pythonRules } from './rules/package/python.ts';
import { terraformRules } from './rules/package/terraform.ts';

const config: AllConfig = {
  extends: ['config:recommended'],
  platform: 'github',
  platformCommit: 'enabled',
  autodiscover: true,
  autodiscoverRepoSort: 'updated_at',
  autodiscoverRepoOrder: 'asc',

  onboarding: false,
  requireConfig: 'optional',
  configFileNames: [
    'renovate.json',
    'renovate.jsonc',
    'renovate.json5',
    '.github/renovate.json',
    '.github/renovate.jsonc',
    '.github/renovate.json5',
    '.renovaterc',
    '.renovaterc.json',
    '.renovaterc.jsonc',
    '.renovaterc.json5',
  ],

  dependencyDashboard: {
    enabled: false,
  },

  timezone: 'UTC',
  prHourlyLimit: 20,
  prConcurrentLimit: 10,
  reviewersFromCodeOwners: true,

  commitMessagePrefix: 'chore(deps):',
  commitMessageAction: 'update',
  commitMessageTopic:
    '{{#if groupName}}{{{groupName}}}{{else}}{{{depName}}}{{/if}}',

  enabledManagers: [
    'docker-compose',
    'dockerfile',
    'devcontainer',
    'flux',
    'github-actions',
    'helm-values',
    'helmv3',
    'kubernetes',
    'npm',
    'pep621',
    'pip_requirements',
    'regex',
    'terraform',
  ],

  minimumReleaseAge: '7 days',
  automerge: false,
  packageRules: [
    ...dockerRules,
    ...fluxRules,
    ...githubActionsRules,
    ...npmRules,
    ...pythonRules,
    ...terraformRules,
    ...globalRules,
  ],
};

export default config;
