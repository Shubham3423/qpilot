# QPilot architecture

```text
Browser Extension
  ↓
Recorded Events
  ↓
Recorder Domain
  ↓
Application Journey
```

## Components

- Browser Extension: collects structured interaction events and provides recording controls.
- Recorded Events: typed event payloads with page context and locator candidates.
- Recorder Domain: validates session lifecycle and builds journey summaries.
- Application Journey: a structured representation of the manual workflow for future Playwright generation and AI reasoning.

## Future integration points

- Playwright Generator: consume application journey data to create maintainable automation.
- Workflow Memory: store and rank successful flows for reuse.
- AI Engine: reason over recorded journeys and execute natural-language QA tasks.
- Execution Agent: execute approved workflows in a controlled environment.
- MCP Server: expose QPilot capabilities to external tools.
