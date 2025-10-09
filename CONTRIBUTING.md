# Contribute to ETH.Build Revamp

ETH.Build.Revamp is an open-source project administered by The Council Capital Group LLC. We appreciate your interest and efforts to contribute to ETH Build Revamp. See the [LICENSE](https://github.com/Chinzillla/eth.build.revamp/blob/main/LICENSE.md) licensing information. All work done is available on GitHub.

We highly appreciate your effort to contribute, but we recommend you talk to a maintainer before spending a lot of time making a pull request that may not align with the project roadmap. Whether it is from ETH.Build Revamp or contributors, every pull request goes through the same process.

## Feature Requests

Feature Requests by the community are highly encouraged. We are working on a public roadmap and will be prioritizing features based on community feedback.

## Code of Conduct

This project, and everyone participating in it, are governed by the [ETH.Build Revamp Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold it. Make sure to read the [full text](CODE_OF_CONDUCT.md) to understand which type of actions may or may not be tolerated.

## Bugs

Eth.Build.Revamp is using [GitHub issues](https://github.com/Chinzillla/eth.build.revamp/issues) to manage bugs. We keep a close eye on them. Before filing a new issue, try to ensure your problem does not already exist.

---

## Before Submitting a Pull Request

The Eth.Build.Revamp moderator/admin will review your pull request and either merge it, request changes, or close it.

Once approved please delete your branch!

## Contribution Prerequisites

- You have [Node.js](https://nodejs.org/en/) at version `>= v18 and <= v22`
- You are familiar with [Git](https://git-scm.com).

**Before submitting your pull request** make sure the following requirements are fulfilled:

- Fork the repository and create your new branch from `develop`.
- Run `npm install` in the root of the repository.
- Run `npm run dev` in the root of the repository.
- If you've fixed a bug or added code that should be tested, please make sure to add tests
- Ensure the following test suites are passing:
  - `npm test:unit`
  - `npm test:front`
  - `npm test:e2e --setup --concurrency=1`
- Make sure your code lints by running `npm run lint`.
- If your contribution fixes an existing issue, please make sure to link it in your pull request.

## Development Workflow

### 1. Fork the [repository](https://github.com/chinzillla/eth.build.revamp)

[Go to the repository](https://github.com/chinzillla/eth.build.revamp) and fork it using your own GitHub account.

### 2. Clone your repository

```bash
git clone git@github.com:YOUR_USERNAME/eth.build.revamp.git
```

### 3. Install the dependencies

Go to the root of the repository and run the setup:

```bash
cd eth.build.revamp
git checkout develop
git checkout -b "type/subject"
npm install
npm run dev
```

Read below to understand what the type/subject should look like

## Git Conventions

### Commit messages

We use the following convention:

```
type: subject
```

The goal of this convention is to help us generate changelogs that can be communicated to our users.

#### Type

The types are based on our GitHub label, here are a subset:

- `fix` – When fixing an issue.
- `chore` – When doing some cleanup, working on tooling, some refactoring. (usually reserved for **internal** work)
- `doc` – When writing documentation.
- `feat` – When working on a feature.

#### Subject

The subject of a commit should be a summary of what the commit is about. It should not describe what the code is doing:

- `feat: what the feature is`
- `fix: what the problem is`
- `chore: what the PR is about`
- `doc: what is documented`

Examples:

- `feat: introduce document service`
- `fix: unable to publish documents due to missing permissions`
- `chore: refactor data-fetching in EditView to use react-query`
- `doc: document service API reference`

> ⚠️ For a `fix` commit the message should explain what the commit is fixing. Not what the solution is.

---

### Github branches

only fix/, feat/, chore/, and doc/ branches are allowed. The branch name should be prefixed by the type of work you are doing.

examples:

- `feat/add-document-service`
- `fix/publish-document-permissions`
- `chore/refactor-edit-view`
- `doc/add-service-api-reference`

Invalid examples:

- `add-document-service`
- `bug/publish-document-permissions`
- `feature/refactor-edit-view`
- `documentation/add-service-api-reference`

If your commit and pr does not follow our naming convention, it will be rejected by our maintainers.

### Extended Description for Pull Requests and Commits

When creating a pull request or commit, you can add an extended description after the subject. This is required, and you must provide more context about your changes. Feel free to include screenshots that will only benefit for providing additional context.

examples: 

```
feat: introduce document service
This service is responsible for managing documents in the application. It provides methods to create, read, update, and delete documents. This is a foundational feature that will be used by other parts of the application.
```

```
fix: unable to publish documents due to missing permissions
The issue was caused by a missing permission check in the publishDocument function. This fix adds the necessary permission check to ensure that only authorized users can publish documents.
```

```
chore: refactor data-fetching in EditView to use react-query
This refactor improves the data-fetching logic in the EditView component by leveraging react-query. This change enhances performance and simplifies the codebase.
```

```
doc: document service API reference
This documentation provides an overview of the Document Service API, including available methods, parameters, and usage examples.
```
---

## Miscellaneous

### Repository Organization

We do our best to keep the develop branch as clean as possible, with tests passing at all times. However, the develop branch can move faster than the release cycle.

### Reporting an issue

If you find a bug, please open an issue on [GitHub Issues](https://github.com/eth.build.revamp/issues) with a clear title and description, along with the steps to reproduce it. Alternatively you can visit our [Discord](https://discord.gg/ZFsBBJMwc5) and ask for contribution help in the `#contribution-help` channel.
