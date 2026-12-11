# carbon

A front-end portfolio concept for a carbon accounting and carbon credit management platform. The project explores how a complex sustainability workflow can become a clear, structured workspace for organisations tracking emissions, reviewing projects, managing credit portfolios, and preparing reports.

## Tech Stack

- **React 19** for a component-driven interface and reusable application views.
- **TypeScript** for typed domain models, component contracts, and predictable state updates.
- **Vite** for the development server and production build workflow.
- **Tailwind CSS 4** for a consistent visual system and responsive layouts.
- **Motion** for page transitions and interface animation.
- **Lucide React** for a consistent set of interface icons.
- **Browser Local Storage** for saving the interactive demo state between visits.

## Project Overview

carbon is designed as an interactive product experience rather than a static dashboard mockup. It combines a public-facing landing page with an organisation workspace containing several connected areas of the product.

The concept focuses on the information architecture behind sustainability operations. Emissions records, carbon credit projects, portfolio holdings, retirement activity, and reporting data each have their own place, while remaining connected through shared application state.

## What the Platform Demonstrates

### Emissions Management

- Record emissions across Scope 1, Scope 2, and Scope 3.
- Organise entries by reporting quarter.
- Distinguish estimated records from verified records.
- Review emissions totals and reporting status.

### Carbon Credit Marketplace

- Browse a collection of illustrative carbon projects.
- Search by project name, identifier, or location.
- Filter projects by category, registry, and vintage.
- Compare selected projects and open individual project details.

### Portfolio and Retirement Workflows

- Simulate acquiring credits from a selected project.
- Track held and retired credit volumes.
- Retire credits against a reporting period.
- Maintain a transaction ledger with project references and serial ranges.

### Reporting and Organisation Workspace

- Review emissions and portfolio metrics from an overview dashboard.
- Preview an annual emissions and retirement statement.
- Export ledger data as a CSV file.
- Switch between sample organisations.
- Explore team management, notifications, and workspace navigation.

## Engineering Highlights

- **Typed application modelling:** dedicated TypeScript interfaces describe projects, emissions entries, portfolio holdings, ledger transactions, organisations, team members, and notifications.
- **Modular component structure:** the public homepage, workspace shell, dashboard views, project details, and modal flows are separated into focused components.
- **Centralised state management:** React state connects actions across the marketplace, emissions inventory, portfolio, reports, and notifications.
- **Persistent demo state:** Local Storage preserves changes after a page refresh, with an option to restore the initial sample data.
- **Client-side navigation:** hash-based routes support direct navigation between workspace sections and project detail views.
- **Practical interaction logic:** search, filtering, project comparison, credit calculations, retirement updates, keyboard shortcuts, and CSV export are implemented in the browser.
- **Responsive interface:** the workspace layout adapts to smaller screens while retaining access to its core sections.

## Design Approach

The visual direction uses a restrained forest-green, warm off-white, charcoal, and acid-green palette. Typography, spacing, data hierarchy, and component states support the feel of a focused sustainability workspace.

The interface is organised around the tasks a user needs to complete. Metrics provide a quick overview, tables support detailed review, and actions sit close to the information they affect. This approach demonstrates the ability to turn a broad product idea into a coherent interface with connected user flows.

## Running Locally

```bash
npm install
npm run dev
```

Create a production build:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

Run the TypeScript check:

```bash
npm run lint
```

## Project Scope

This repository is a portfolio demonstration project. It uses illustrative sample data and browser-side state to demonstrate interface behaviour and product workflows. It is not connected to live carbon registries, external emissions verification services, payment providers, or a production backend. Orders, credit retirements, and organisation data are simulated within the demo.

## What This Project Says About My Work

carbon demonstrates my ability to work beyond the visual layer of a website. It shows how I structure a multi-view React application, model domain-specific data with TypeScript, connect interface actions to application state, and design a product experience around real operational tasks.

The goal is to make a complex idea understandable and usable through clear information architecture, considered visual design, and functional front-end interactions.
