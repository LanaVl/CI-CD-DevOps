
I made more changes to check how PR works

## Test Automation Framework

### Overview

The purpose of this project is to serve as a reference and starting point for your future Test Automation Frameworks.

This project uses Playwright and TypeScript for automated testing. The framework is built according to Object-Oriented Programming (OOP) principles, with the Page Object (PO) pattern in mind. Additionally, to achieve clean and readable code, the Method Chaining pattern is applied.

"Method chaining is a common syntax for invoking multiple method calls in OOP languages. Each method returns an object, allowing the calls to be chained together in a single statement without requiring variables to store the intermediate results."

To implement Method Chaining, follow these steps:

1. Create the **navigator** test fixture (see configuration -> test-fixtures.ts file for reference).
2. In the **Navigator** class, create page properties for every page object, and construct other page objects using **page** and **navigator** (see pages -> navigator-page.ts file for reference).

3. You are all set. Now, using **navigator** test fixture, you can chain methods and keep the tests clear and clean. 
Note: Make sure to await each test step.

```
test('Validate search term on result list page', async ({ navigator }) => {
  await (await (await (await 
    navigator.load())
              .enterSearchTerm(Animal.DOG))
              .clickSearch())
              .validateSearchTerm();
});
```

**N.B.** If, for some reason, you are not a fan of the Method Chaining pattern, you can simply skip it and stick to the classic POM pattern where you create a test fixture for each page object.

### Project structure

```
web-app-test/
│
├── configuration/
│   └── ...
├── pages/
│   └── ...
├── playwright-report/
├── services/
│   └── ...
├── test-results/
├── tests/
│   └── ...
├── utils/
│   └── ...
├── .env
├── .gitignore
├── package-lock.json
├── package.json
├── playwright.config.ts
└── README.md
```

- **configuration/**: Configuration files, such as Playwright fixtures and any other configurations needed for tests.
- **pages/**: Page object models for different pages of the application.
- **playwright-report/**: Holds the test report and provides overall test results.
- **services/**: Modular service modules that encapsulate specific functionalities or interactions with external services in the project (e.g. database.service).
- **test-results/**: Store test artifacts such as screenshots and traces when a test fails.
- **tests/**: Playwright test scripts for various functionalities.
- **utils/**: Utility functions, helpers and extensions that can be shared across different parts of the project (e.g. playwright-extension, csv-reader, etc).
- **.env**: Contain environment-specific configuration settings (e.g. passwords, database settings, etc).

**N.B.** Currently, the `services` and `utils` folders are empty, serving as an example of a good practice. 

### Installation

1. Clone the repository
2. Navigate to folder and install dependencies using **npm install**

### Configuration

1. Add a new **.env** file to the root of the project to manage environment variables (note: .env is added to .gitignore).
2. Add the **ENVIRONMENT** variable to the .env file and set it to either `test` or `pre-prod`. Later on, you can update/extend both the `.env` file and the `env-config.json` file acording to your project needs. 

### Usage

1. Run end-to-end tests (playwright config -> testDir): **npx playwright test**
2. Run end-to-end tests in UI Mode: **npx playwright test --ui**
3. Run end-to-end tests in a specific file: **npx playwright test ui-test-example.spec.ts**
4. Run specific end-to-end test from the line number where the `test(..` is definited: **npx playwright test ui-test-example.spec.ts:13**
5. Run end-to-end tests in debug mode: **npx playwright test --debug**
6. Run the test generator to record a test: **npx playwright codegen**
7. Run end-to-end tests in headed mode: **npx playwright test --headed**
8. Run end-to-end tests on different browsers: **npx playwright test --project webkit** 
9. Run end-to-end tests with x workers: **npx playwright test --workers 3**
10. Run end-to-end tests with a certain tag, e.g., High: **npx playwright test --grep "High"**
11. Run end-to-end tests but skip a certain tag, e.g., High: **npx playwright test --grep-invert "High"**
12. To open last HTML report, run: **npx playwright show-report**
13. To open the saved trace add the full path to it: **npx playwright show-trace test-results/example-has-title-chromium/trace.zip**
14. Run and debug end-to-end tests via VS Code extension: Install **Playwright Test for VSCode** 

### Contribute

To contribute to the project, follow these simple principles:

1. Create a new branch: **git checkout -b feature/my-feature**.
2. Make your changes and commit them: **git commit -m "Add new feature"**.
3. Push to the branch: **git push origin feature/my-feature**.
4. Create a pull request.
5. Any additional updates (e.g., requested by reviewer) should be pushed to the same branch (i.e., feature/my-feature) to be registered as an update.

### Docker

There are several options for running Playwright tests using Docker, depending on your specific requirements. Here are some of them:
1. **Using a pre-built Docker image**: A pre-built Docker image that includes Playwright and all its dependencies, such as ```mcr.microsoft.com/playwright:v1.41.1-jammy```, can be used. You can run your Playwright tests inside a container based on this image.
2. **Building a custom Docker image**: You can create a custom Docker image that includes your Playwright tests and any other dependencies. This can be useful if you have specific requirements, such as installing additional dependencies or running the tests in a specific environment. You can use a Dockerfile as an example.
3. **Using Docker Compose**: Docker Compose can be used to define and run multiple testing services together as a single test suite. This can be useful if you have multiple services that need to be run together.
