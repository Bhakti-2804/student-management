# Student Management Starter Project

This is a small beginner project for the Software Engineering CI/CD practical. It includes a simple Student Management web page, a Node.js HTTP server, unit tests, a build script and a GitHub Actions workflow.

## Requirements

- Node.js 22 or newer
- Git
- A GitHub account
- Visual Studio Code (recommended)

## Run locally

Open this folder in VS Code and run:

```bash
npm ci
npm run lint
npm test
npm run build
npm start
```

Then open http://localhost:3000 in a browser. You can add and delete student records. The sample data is held in memory and resets when the server restarts.

## GitHub Actions

The workflow is already included at `.github/workflows/ci.yml`. Push the project to the `main` branch to trigger the Lint, Test and Build jobs.

## Demonstrate a failed run

Make a temporary syntax error in `src/students.js`, for example add this invalid line:

```js
const = ;
```

Commit and push the change. The Lint job should fail because `npm run lint` runs Node.js syntax checks. Remove the invalid line, commit and push the correction. The next run should pass.

## Note about the workshop presentation

The presentation describes a Node.js/Express Student Management application. This lightweight starter uses Node.js's built-in HTTP module instead of Express so a new learner can run the project without installing third-party packages. It still demonstrates the GitHub Actions CI workflow and the Student Management use case. Follow your instructor's instructions if an Express-specific implementation is required.

The starter does not include a real Jenkins server, cloud server or SSH deployment credentials. A live Jenkins deployment requires those separately configured resources.
