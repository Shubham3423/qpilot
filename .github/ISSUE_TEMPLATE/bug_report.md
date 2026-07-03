name: Bug report
about: Report an issue with the QPilot monorepo or services.
title: '[BUG] '
labels: bug
body:
  - type: markdown
    attributes:
      value: |
        ## Summary
        
        Describe the bug and steps to reproduce.
  - type: input
    id: expected
    attributes:
      label: Expected behavior
  - type: input
    id: actual
    attributes:
      label: Actual behavior
  - type: input
    id: steps
    attributes:
      label: Steps to reproduce
