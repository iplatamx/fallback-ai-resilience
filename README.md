# FALLBACK · Business Process Digital Twin & Operational Resilience Simulator

Which steps can your team keep running when demand surges or a system fails? [Problem statement in Spanish](docs/02-entrepreneurship/A3_FALLBACK_v4.pdf)

## Enterprise digital twin

The [approved product scope](docs/03-sdlc/01-requirements/proyecto_base.md) applies across industries. Supplier payments demonstrate all three pillars in the MVP. Start with how people and systems work today, then compare changes in automation or AI and test how the team would recover from a disruption. Evaluate each scenario for productivity, profitability, operational risk and the ability to return to manual or hybrid work.

![Gemelo Digital Empresarial — operación actual, transformación tecnológica y resiliencia operacional](docs/01-planning/FALLBACK_Gemelo_Digital_Empresarial.webp)

FALLBACK helps teams model business processes visually, test demand surges and system failures, and compare manual, digital and hybrid recovery plans. The baseline can run without AI. The proposed MVP will suggest where AI assistance or an agent might help, show the assumptions behind each suggestion and simulate what happens if that assistance fails. [Supplier payments pilot](docs/03-sdlc/procesos.md).

The MVP will pair an operational digital twin with a human capability digital twin. Synthetic events will connect service queues and AI outages to anonymous role profiles, skills and staffing constraints. [Scope and acceptance test](docs/03-sdlc/gemelos.md).

**Status** · Planning for AWS Amplify Your Ideas. The application, tests and deployment are pending.

## Project guide

- [Execution plan in Spanish](PROJECT-PLAN.md) — 50 activities across five phases.
- [Agent instructions](AGENTS.md) — how to resume work and document evidence.
- [Planning](docs/01-planning/) · [Entrepreneurship](docs/02-entrepreneurship/) · [Engineering](docs/03-sdlc/) · [Hackathon](docs/04-hackathon/) · [Submission](docs/05-submission/)

Application code belongs in src, backend definitions in amplify, automated tests in tests and workflows in .github. The open source license is pending selection before submission.
