import * as migration_20261227_011122_initial from './20261227_011122_initial';
import * as migration_20261227_160215_episodes from './20261227_160215_episodes';

export const migrations = [
  {
    up: migration_20261227_011122_initial.up,
    down: migration_20261227_011122_initial.down,
    name: '20261227_011122_initial',
  },
  {
    up: migration_20261227_160215_episodes.up,
    down: migration_20261227_160215_episodes.down,
    name: '20261227_160215_episodes'
  },
];
