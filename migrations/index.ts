import * as migration_20261227_011122_initial from './20261227_011122_initial';

export const migrations = [
  {
    up: migration_20261227_011122_initial.up,
    down: migration_20261227_011122_initial.down,
    name: '20261227_011122_initial'
  },
];
