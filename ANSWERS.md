
# Week 11 - SonarQube Answers

## Exercise 1 - SonarQube in Docker

### What does docker ps show?

The docker ps command shows running containers.
The STATUS column shows that SonarQube is running.
The PORTS column shows that it uses port 9000.

### Why use Docker instead of installing SonarQube directly?

Docker makes SonarQube easier to install and manage.
It keeps SonarQube separate from my computer's
other applications and makes it easier to restart.



## Exercise 2 - My First Scan

### Did the project pass or fail the quality gate?

My project passed the quality gate.

### How many issues did SonarQube find?

SonarQube found 0 issues in the first scan.

The project has 660 lines of code, 5.1% duplication,
and 0% test coverage.


## Exercise 3 - Read Before You Fix

### Issue 1 - Top-level await

Rule: typescript:S7785
File: sync-loan-tables.ts
Line: 33
Severity: Medium
Category: Maintainability

SonarQube found `void createTables();`.

The function is asynchronous, but the code does not wait
for its Promise to finish.

Suggested improvement:
`await createTables();`

I agree with SonarQube because top-level await makes
the code easier to understand and handles the asynchronous
operation more clearly.

### Issue 2 - Unsafe string conversion

Rule: Avoid Object's default stringification
File: index.ts
Line: 73
Severity: Low
Category: Maintainability

SonarQube found that String(sort) might convert
an object into "[object Object]".

This can happen because query parameters do not
always contain simple strings.

Suggested improvement:
Check that sort is a string before using it
in the allowedSorts validation.

I agree with SonarQube because explicit type checking
makes the API safer and the code easier to understand.

### Issue 3 - Deprecated Sentry function

Rule: Avoid deprecated APIs
File: index.ts
Line: 585
Severity: Low
Category: Maintainability

SonarQube found that the Sentry.setupExpressErrorHandler()
function uses a deprecated signature.

This means the function may be removed or changed
in a future version of Sentry.

Suggested improvement:
Check the installed Sentry SDK version and migrate
to the supported Express integration when appropriate.

I agree with SonarQube because using supported APIs
makes the code easier to maintain and update.



### What is the difference between security, reliability, and maintainability?

Security means protecting the application and its data
from attacks or unauthorized access.

Reliability means making sure the application works
correctly without unexpected failures.

Maintainability means keeping the code easy to understand,
update, and improve.

### What is the difference between SonarQube, tests, and Sentry?

SonarQube analyzes code to find potential quality,
security, and maintainability problems.

Tests check whether the application behaves as expected.

Sentry monitors errors while the application is running
and helps developers investigate them.

These tools work together, but they have different purposes.

## Exercise 4 - Scanner Configuration

### Why should we keep the SonarQube token out of the code?

A SonarQube token is used for authentication.
If we write it directly in the source code and push it
to GitHub, other people might be able to use it.

I stored my token in a private .env file instead.
The .env file is ignored by Git, so it will not
be included in normal commits.

I also created .env.example to show which environment
variables are needed without exposing their values.

### Why use sonar-project.properties?

The sonar-project.properties file stores the
configuration for the SonarQube scanner.

It specifies the project key, project name,
version, and location of the source code.

This makes the configuration easier to manage
and means I do not need to type all the settings
manually every time.

### How did I run the analysis?

I installed @sonar/scan and dotenv-cli as
development dependencies.

I added an npm script that loads the environment
variables from .env and starts SonarScanner.

I ran:

npm run sonar

The analysis completed successfully using the
Sonar way comprehensive TypeScript quality profile.

## Exercise 5 - Scan Only Your Code

### Why should we exclude generated files and dependencies?

We should exclude generated files and dependencies because
they are not part of the source code we directly maintain.

Scanning them can add unnecessary files to the analysis,
produce irrelevant findings, and make the results harder
to understand.

### Which files did I exclude?

I configured sonar.exclusions in sonar-project.properties
to exclude:

- node_modules/** - installed dependencies
- dist/** - compiled output
- coverage/** - generated test coverage reports
- .scannerwork/** - temporary SonarQube scanner files
- screenshots/** - assignment screenshots

### What changed after applying the exclusions?

Before adding exclusions, SonarQube indexed 23 files.

After adding exclusions, it indexed 17 files.

The number of TypeScript source files analyzed stayed
the same at 9.

The analysis completed successfully, confirming that
unnecessary files were excluded while my TypeScript
source code remained included.




**********## Problems I Had During the Assignment**********

I had some problems connecting SonarScanner to my first SonarQube project. I kept getting a **401 Unauthorized** error, even after trying to fix the token.

We decided to create a new SonarQube project, `week11-sonarqube-new`, and repeat the scans. I also had an issue because my `.env` file wasn't loading the token correctly. After fixing that, everything worked.

SonarQube found **5 maintainability issues** (4 Low and 1 Medium). Some examples were:

- Using `void` instead of top-level `await`.
- Converting values to strings without checking their type.
- Using a deprecated Sentry function.

In the end, the scans worked, the Quality Gate passed, and I learned more about authentication, scanner configuration, and code quality.


---

# Week 13 — React Frontend for Library API

## Exercise 1 — React and TypeScript Setup
I created a React project using Vite and TypeScript.

I installed the dependencies and started the frontend. The application opened correctly in my browser.

Screenshot:(week13-screenshots/react+vite-exc1.png)

## Exercise 2 — Axios and CORS
I installed Axios to connect React to my backend API.

I also added CORS to Express so the frontend could communicate with the backend.

I tested the connection, and it worked.


## Exercise 3 — Display Books
I used Axios to get the books from my database.

React displays the book titles, authors, genres, and publication years.

I also added a counter showing the total number of books.

Screenshot:(week13-screenshots/exercise-02-03-books.png)

## Exercise 4 — Add Book with Zod Validation
I created a form to add new books.

I used Zod to check the information before sending it to the backend.

I tested an empty title and got a validation error.

I also added a new book successfully.

Screenshots:(week13-screenshots/exercise-04-validation.png)(week13-screenshots/exercise-04-success-all-books.png)

## Exercise 5 — Delete Book with Confirmation
I added a Delete button to each book.

Before deleting, the application asks for confirmation.

I tested Cancel and OK. The book was deleted only when I confirmed.

The book list updated automatically.

Screenshots:(week13-screenshots/exercise-05-delete-success.png)(week13-screenshots/exercise-05-delete-confirmation.png)

## Exercise 6 — Edit Book with PUT
I added an Edit button and created an edit form.

The form shows the book's current information.

I changed the title, genre, and year and saved the changes using PUT.

The updated information appeared in the book list.

Screenshots:(week13-screenshots/exercise-06-edit-success.png)(week13-screenshots/exercise-06-edit-form.png)

## Problems and Solutions
I had a few small problems during this assignment.

At first, I ran some commands in the wrong folder. I fixed this by opening the correct project.

I also had two TypeScript errors because I placed a function in the wrong part of my code. After fixing it, the build passed.

I had some problems with Git commands, but I fixed them and pushed my work to GitHub.

In the end, all six exercises worked, and I learned how to connect React to my backend and manage books using an API.