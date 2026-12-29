# Contributing

Thanks for your interest in contributing.

## Contributor License Agreement (CLA)

Before a pull request can be merged, external contributors must sign the
Contributor License Agreement (CLA), which grants the project the rights to
distribute the contribution under the project license and to use it in
commercial editions.

## Development workflow

1. Fork the repository and create a topic branch.
2. Align your toolchain with the version baseline documented in
   `fullstack-demo/README.md` (JDK 17, Maven 3.8.8 via `mvnw`,
   Node.js 20.20.2, pnpm 10.13.1).
3. Run backend and frontend unit tests locally before submitting:
   - `cd fullstack-demo/backend && sh ./mvnw -B test`
   - `cd fullstack-demo/frontend && pnpm test`
4. Open a pull request with a clear description and link any related issue.

## Compliance checks

The CI pipeline verifies release materials, dependency licenses, sensitive
information, and content boundaries. Please make sure your contribution does
not introduce copyleft (GPL/AGPL/SSPL) dependencies, credentials, or internal
requirement / design / test-case documents.

## Code of conduct

Be respectful and constructive in issues, reviews, and discussions.
