# Rentman Take Home Assignment

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.1.4.

## Prerequisites

- Node.js v20.19.0 or newer

## Completion notes

Given the complexity of the problem and my available completion time, I was only able to implement a static layout according to the design, and wire up some simple logic for opening/closing the folders. I wasn't able to implement:

- Loading the response.json data in via a mock API
- Dynamically generating the list nodes from said response data
- Displaying the selected item IDs
- Implementing the clear functionality for the folder

Given a fair amount more time, I'm sure I'd be able to come up with a solution that satisfies all the requirements.

Additionally, I would want to implement tests on these features with more time.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
