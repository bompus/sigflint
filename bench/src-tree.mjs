// The git tree of src/, which ties a result to the code it came from.
import { execFileSync } from 'node:child_process';

/** The tree hash of the committed src/. It throws when src/ has uncommitted changes. @param {string} rootDir */
export function srcTree(rootDir) {
  /** @param {...string} args */
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8', cwd: rootDir }).trim();
  if (git('status', '--porcelain', '--', 'src')) {
    throw new Error('src/ has uncommitted changes: commit them, then measure and record');
  }
  return git('rev-parse', 'HEAD:src');
}
