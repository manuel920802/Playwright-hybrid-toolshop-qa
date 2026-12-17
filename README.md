# ⚡ Playwright & TypeScript Hybrid API + UI Automation Framework

[![Playwright Hybrid Tests](https://github.com/manuel920802/Playwright-hybrid-toolshop-qa/actions/workflows/playwright.yml/badge.svg)](https://github.com/manuel920802/Playwright-hybrid-toolshop-qa/actions/workflows/playwright.yml)

A full-stack **Hybrid Test Automation Framework** built with **Playwright**, **TypeScript**, and **Zod**, engineered to automate [Practice Software Testing (The Toolshop)](https://practicesoftwaretesting.com) by combining **REST API test data seeding**, **JWT & Session Storage injection**, **runtime JSON schema validation**, and **Object-Oriented Page Objects**.

---

## 🏗️ Architectural Highlights

- **True Hybrid API → UI Execution (`addInitScript`):** Instead of slow UI registration and login flows, custom fixtures register a unique user via `POST /users/register`, retrieve a live JWT Bearer token via `POST /users/login`, create and populate a shopping cart via `POST /carts`, and inject `auth-token` (`localStorage`) and `cart_id` (`sessionStorage`) directly into the browser before page load.
- **Cross-Layer State Verification:** Seeds completed orders via `POST /invoices` and verifies that backend-generated invoice numbers, billing addresses, and totals render accurately inside the Angular `/account/invoices` UI table.
- **Runtime API Contract Validation (`Zod`):** Validates every API response payload (`LoginResponseSchema`, `ProductListResponseSchema`, `InvoiceResponseSchema`, `UnauthorizedErrorSchema`, `ValidationErrorSchema`) at runtime to catch schema drift immediately.
- **Object-Oriented Page Object Model (POM):** Uses `abstract class BasePage` to enforce page-load contracts (`abstract verifyPageLoaded()`) and encapsulate shared navigation across `AccountPage`, `CheckoutPage`, and `InvoicesPage`.
- **Dependency Injection & Fixture Composition (`test.extend`):** Automatically wires API clients, Page Objects, and pre-authenticated browser contexts into tests with zero `beforeEach` boilerplate.
- **REST API Security & Negative Contract Testing (`@api`):** Validates JWT authorization boundaries (`401 Unauthorized` on missing/tampered tokens and invalid credentials) and duplicate user conflicts (`409 Conflict`).
- **Tag-Based Execution & `test.step` Reporting:** Supports targeted CI execution (`@smoke`, `@hybrid`, `@api`) and organizes hybrid workflows into collapsible, time-tracked steps in the HTML report.
- **Static Code Analysis & CI/CD (`ESLint` + `GitHub Actions`):** Runs `eslint-plugin-playwright` anti-flakiness guardrails as a fast quality gate before executing Playwright suites on every push/PR.

---

## 📂 Framework Structure

```text
├── .github/workflows/
│   └── playwright.yml          # CI/CD pipeline (ESLint quality gate + Playwright execution)
├── api/
│   ├── AuthApiClient.ts        # User registration, JWT login, & /users/me endpoints
│   └── ProductApiClient.ts     # Catalog lookup, cart seeding, & invoice creation endpoints
├── fixtures/
│   └── hybrid.fixture.ts       # Custom DI fixtures (authenticatedUser & seededCart injection)
├── pages/
│   ├── BasePage.ts             # Abstract parent class for all Page Objects
│   ├── AccountPage.ts          # User menu & Account Dashboard locators/assertions
│   ├── CheckoutPage.ts         # Multi-step checkout wizard & payment confirmation
│   └── InvoicesPage.ts         # Account Invoices table verification
├── test-data/
│   ├── api.schemas.ts          # Zod runtime validation schemas & inferred TypeScript types
│   ├── product.types.ts        # Invoice payload interfaces
│   └── user.types.ts           # User registration payload interfaces
├── tests/
│   ├── api-security.spec.ts    # REST API 401/409 security & negative contract suite (@api)
│   ├── hybrid-checkout.spec.ts # API-seeded user & cart -> UI checkout flow (@hybrid, @smoke)
│   ├── hybrid-invoices.spec.ts # API invoice creation -> UI table verification (@hybrid, @smoke)
│   └── hybrid-profile.spec.ts  # API registration -> JWT injection -> UI profile (@hybrid, @smoke)
├── .env.example                # Environment variable template
├── eslint.config.mjs           # ESLint + eslint-plugin-playwright anti-flakiness rules
├── package.json                # Dependencies, lint, & tag-filtered npm scripts
├── playwright.config.ts        # Playwright & baseURL configuration
└── tsconfig.json               # Strict TypeScript compiler configuration
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) (v18 or v20+)
- npm

### Installation & Local Execution

1. **Clone the repository:**

   ```bash
   git clone https://github.com
   cd Playwright-hybrid-toolshop-qa
   ```

2. **Install dependencies and Playwright browsers:**

   ```bash
   npm install
   npx playwright install chromium
   ```

3. **Configure environment variables:**

   ```bash
   cp .env.example .env
   ```

4. **Run static analysis & test suites:**

   ```bash
   npm run lint          # Run ESLint & Playwright anti-flakiness checks
   npm test              # Run all Hybrid & API suites
   npm run test:smoke    # Run critical path @smoke tests
   npm run test:hybrid   # Run Hybrid API -> UI tests (@hybrid)
   npm run test:api      # Run REST API security & contract tests (@api)
   ```

5. **Open the interactive HTML test report:**
   ```bash
   npm run report
   ```
