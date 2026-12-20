const fs = require('fs');
const {spawnSync} = require('child_process');

// Bypass Apple's xcrun launcher, which can fail under Intel Node on ARM Macs.
const developerGit = '/Library/Developer/CommandLineTools/usr/bin/git';
const git = process.platform === 'darwin' && fs.existsSync(developerGit)
  ? developerGit
  : 'git';

const result = spawnSync(process.execPath, [
  require.resolve('gh-pages/bin/gh-pages'),
  '--git', git,
  '-b', 'master',
  '-d', 'build',
  '-r', 'git@github.com:pbpranavk/pbpranavk.github.io.git',
  ...process.argv.slice(2)
], {stdio: 'inherit'});

if (result.error) {
  console.error(result.error.message);
}
process.exit(result.status === null ? 1 : result.status);
