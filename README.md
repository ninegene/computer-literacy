# Computer Literacy

A free, self-paced learning site in development for understanding computers, phones, software, the internet, security, programming, and AI. It is for beginners and people refreshing their knowledge.

The site offers a guided path, a searchable English catalog, quizzes, and browser-local progress without sign-in. Learners can choose their devices and export or import progress as a JSON file.

The site and hosting configuration are under development and have not been deployed. See [the project brief](docs/project.md) and [hosting notes](infra/README.md).

## Local development

Install the tools in `mise.toml`, then run `just install` and `just dev`. Installation also downloads Playwright's Chromium browser for end-to-end tests. Run `just check` before proposing changes. `just` lists available tasks. See [translation instructions](docs/translations.md) when adding a language.

Dependabot checks npm and GitHub Actions weekly. A scheduled version check reports outdated runtime and development-tool pins in an issue.

## Licensing

Original software is licensed under [MIT](LICENSE). Original educational content is licensed under [CC BY 4.0](LICENSE-CC-BY-4.0). Third-party resources retain their own licenses.
