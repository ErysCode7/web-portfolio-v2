/**
 * `content` is non-standard and earns its place: updating a project description
 * is neither a feature nor a fix, and folding it into `chore` destroys the one
 * thing this history is good for — seeing at a glance whether a commit changed
 * behaviour or prose.
 *
 * Scopes are a warning, not an error. A scope list that blocks a commit is a
 * scope list you will fight at 11pm and then bypass with --no-verify.
 */
const config = {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'type-enum': [
      2,
      'always',
      [
        'feat',
        'fix',
        'perf',
        'refactor',
        'style',
        'content',
        'test',
        'build',
        'ci',
        'docs',
        'chore',
        'revert',
      ],
    ],
    'scope-enum': [
      1,
      'always',
      [
        'hero',
        'about',
        'skills',
        'experience',
        'work',
        'playground',
        'contact',
        'footer',
        'nav',
        'ui',
        'tokens',
        'seo',
        'a11y',
        'perf',
        'og',
        'deps',
        'ci',
      ],
    ],
    'subject-case': [2, 'never', ['start-case', 'pascal-case', 'upper-case']],
    'header-max-length': [2, 'always', 72],
  },
}

export default config
