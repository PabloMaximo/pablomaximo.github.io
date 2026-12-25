import { execFileSync } from 'node:child_process';

function git(...args) {
  return execFileSync('git', args, {encoding:'utf8'}).trim();
}

const remote = git('remote', 'get-url', '--push', 'origin');
if (!/^(https:\/\/github\.com\/|git@github\.com:)PabloMaximo\/pablomaximo\.github\.io(?:\.git)?$/i.test(remote)) {
  throw new Error('Expected origin to be the personal PabloMaximo/pablomaximo.github.io repository.');
}
if (git('branch', '--show-current') !== 'source' || git('status', '--porcelain')) {
  throw new Error('Commit your changes on the source branch before publishing.');
}
git('fetch', 'origin', 'main', 'source');
if (git('rev-parse', 'origin/source') !== git('rev-parse','HEAD')) {
  throw new Error('Push your source commit and make sure it matches origin/source.');
}
const tree = git('rev-parse', 'HEAD:docs');
const current = git('rev-parse', 'origin/main^{tree}');
if (tree === current) {
  console.log('The same build is already on main.');
} else {
  // Reject replacement of a branch whose files did not come from this project.
  const builds = git('log','--format=%H','--','docs').split('\n');
  if (!builds.some(commit => git('rev-parse', commit + ':docs') === current)) {
    throw new Error('The live branch has independent edits. Review them before publishing.');
  }
  const sha = git('commit-tree', tree, '-p', 'origin/main', '-m', 'Publish site from ' + git('rev-parse','--short','HEAD'));
  git('push','origin',sha + ':refs/heads/main');
  console.log('Pushed the site to main. Check the Pages deployment in GitHub.');
}
