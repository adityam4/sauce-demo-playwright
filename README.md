# SauceDemo Playwright Automation

Web automation project for the SauceDemo e-commerce application using Playwright, JavaScript and Page Object Model (POM).

## Technologies

Playwright, JavaScript, Node.js, npm, dotenv and GitHub Actions.

## Test Coverage

- Login page validation
- Successful login
- Invalid login validation
- Add product to cart
- End-to-end checkout

## Project Structure

- pages: Reusable page objects
- tests: Login, cart and checkout test cases
- playwright.config.js: Browser and test execution configuration

## Setup

1. Install dependencies: npm ci
2. Install browsers: npx playwright install
3. Create a .env file with SAUCE_USERNAME and SAUCE_PASSWORD using the public SauceDemo credentials.

## Test Execution

- All browsers: npx playwright test
- Chromium only: npx playwright test --project=chromium
- HTML report: npx playwright show-report

## Results

5 test cases executed across Chromium, Firefox and WebKit. All 15 test executions passed locally.

## Application

https://www.saucedemo.com/