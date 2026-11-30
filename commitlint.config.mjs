// Conventional Commits for this repository, declared so the CHANGELOG and the
// version can be derived from history rather than remembered (release.ripple).
//
// The rule is already enforced locally by `.husky/commit-msg` (a dependency-free
// shell validator) and the subjects in this repository follow it
// (`feat(web): …`, `fix(realtime): …`, `chore(standard): …`, `docs(perf): …`).
// This file states the same rule for `npx commitlint` / any editor or CI consumer
// that speaks commitlint.
//
// The rules are written out rather than inherited from `@commitlint/config-conventional`
// on purpose: CI installs with `--frozen-lockfile`, so a config that pulled a
// dependency in would need a lockfile change before the rule meant anything. The
// type set is the Conventional Commits default and matches `.husky/commit-msg`.
export default {
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'build',
        'chore',
        'ci',
        'docs',
        'feat',
        'fix',
        'perf',
        'refactor',
        'revert',
        'style',
        'test',
      ],
    ],
    'type-case': [2, 'always', 'lower-case'],
    'type-empty': [2, 'never'],
    'scope-case': [2, 'always', 'lower-case'],
    'subject-empty': [2, 'never'],
    'subject-full-stop': [2, 'never', '.'],
    'header-max-length': [2, 'always', 100],
    'body-leading-blank': [2, 'always'],
    'footer-leading-blank': [2, 'always'],
  },
};
