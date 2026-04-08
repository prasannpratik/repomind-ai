---
name: readme-generator
description: Generate professional, production-ready README.md files
version: 1.0.0
author: RepoMind AI
trigger: User asks to create, update, or improve a README file
tools:
  - Read
  - Write
---

# Skill: readme-generator

## Purpose

Create a comprehensive, professional README.md that serves as the single source of truth for a project.

## Input

- Repository structure and files
- Package manifest (package.json, pyproject.toml, Cargo.toml, etc.)
- Existing documentation (if any)
- Source code for context

## Output

A complete README.md with all essential sections.

---

## Process

### Step 1: Extract Project Metadata

Read package manifests and extract:

| Field | Source | Fallback |
|-------|--------|----------|
| Project name | `name` in package.json | Repository name |
| Version | `version` field | `1.0.0` (default) |
| Description | `description` field | Analyze from code |
| License | `license` field or LICENSE file | `MIT` (default) |
| Author | `author` field | Git config |
| Repository | `repository` field | Git remote URL |
| Keywords | `keywords` array | Extract from features |

### Step 2: Identify Project Type

Determine project type from structure:

| Type | Indicators | README Focus |
|------|------------|--------------|
| Library | Exports modules, publish config | API reference, installation |
| CLI Tool | `bin` entry, executable | Commands, examples |
| Application | Server/start script, deploy config | Setup, deployment |
| Framework | Abstractions for other projects | Architecture, extension |
| Template | Placeholder code, generation scripts | Customization guide |

### Step 3: Analyze Features

Scan codebase for:

| Source | Extract |
|--------|---------|
| Main modules | Core functionality |
| Dependencies | Integrations (DB, APIs, cloud) |
| Comments/docs | Unique features, differentiators |
| Tests | What behavior is verified |

### Step 4: Generate Badges

Create appropriate badges:

```markdown
[![Version](https://img.shields.io/npm/v/{package}.svg)](link)
[![Build Status](url)](link)
[![License](https://img.shields.io/badge/License-{type}-blue.svg)](LICENSE)
[![Downloads](https://img.shields.io/npm/dm/{package}.svg)](link)
```

### Step 5: Write Usage Examples

Create examples at three levels:

| Level | Lines | Purpose |
|-------|-------|---------|
| Quick Start | 3-5 | Instant gratification |
| Basic | 10-15 | Common use case |
| Advanced | 15+ | Power features |

### Step 6: Document Configuration

Extract from code:

- Environment variables (look for `process.env`, `os.getenv`)
- Config files (look for config loading patterns)
- Default values (look for option defaults)

### Step 7: Generate API Reference

For libraries, document:

- Exported classes and functions
- Constructor signatures
- Public methods with parameters
- Return types

---

## README Template

```markdown
# {Project Name}

> {One-sentence value proposition: what it does + why it matters}

[![Version](https://img.shields.io/npm/v/{package}.svg)](https://npmjs.org/package/{package})
[![Build Status](https://github.com/{user}/{repo}/actions/workflows/ci.yml/badge.svg)](https://github.com/{user}/{repo}/actions)
[![License](https://img.shields.io/badge/License-{license}-blue.svg)](LICENSE)
[![Downloads](https://img.shields.io/npm/dm/{package}.svg)](https://npmjs.org/package/{package})

---

## Table of Contents

- [What It Does](#what-it-does)
- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [Configuration](#configuration)
- [API Reference](#api-reference)
- [Examples](#examples)
- [Contributing](#contributing)
- [License](#license)

---

## What It Does

{2-3 sentence elevator pitch. Explain the problem being solved and the unique approach.}

**Use Cases:**

- {Use case 1}
- {Use case 2}
- {Use case 3}

---

## Features

| Feature | Description | Benefit |
|---------|-------------|---------|
| **{Feature 1}** | {What it does} | {Why it matters} |
| **{Feature 2}** | {What it does} | {Why it matters} |
| **{Feature 3}** | {What it does} | {Why it matters} |
| **{Feature 4}** | {What it does} | {Why it matters} |

---

## Installation

### Prerequisites

| Requirement | Version | Why |
|-------------|---------|-----|
| {Runtime} | {version}+ | {Reason} |
| {Dependency} | {version}+ | {Reason} |

### Quick Install

```bash
{install-command}
```

### From Source

```bash
git clone https://github.com/{user}/{repo}.git
cd {repo}
{build-command}
```

---

## Usage

### Quick Start

{Get users running in under 30 seconds. Minimal code, maximum instant gratification.}

```{language}
{3-5 line example}
```

### Basic Example

{Common use case with realistic, copy-paste-ready code.}

```{language}
{10-15 line example with comments}
```

### Advanced Usage

{Power user features, customization, edge cases.}

```{language}
{Advanced example}
```

---

## Configuration

### Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `{VAR1}` | Yes | — | {Description} |
| `{VAR2}` | No | `{default}` | {Description} |
| `{VAR3}` | No | `{default}` | {Description} |

### Configuration File

Create a `{config-file}` in your project root:

```{language}
{
  "key": "value",
  "option": true
}
```

---

## API Reference

### `{ClassName}`

{One-sentence description.}

#### Constructor

```{language}
new {ClassName}({options}: {Options}): {ClassName}
```

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `{param}` | `{type}` | Yes | {Description} |

#### Methods

| Method | Returns | Description |
|--------|---------|-------------|
| `{method1}()` | `{type}` | {Description} |
| `{method2}({arg})` | `{type}` | {Description} |

**Example:**

```{language}
{Usage example}
```

---

## Examples

### Example 1: {Scenario}

{Description of what this example demonstrates.}

```{language}
{Complete, runnable example}
```

### Example 2: {Scenario}

{Description of what this example demonstrates.}

```{language}
{Complete, runnable example}
```

---

## Troubleshooting

| Problem | Cause | Solution |
|---------|-------|----------|
| {Error 1} | {Cause} | {Fix} |
| {Error 2} | {Cause} | {Fix} |

---

## Contributing

Contributions welcome! Here's how to get started:

1. **Fork** the repo
2. **Create** a feature branch (`git checkout -b feat/amazing-feature`)
3. **Commit** your changes (`git commit -m 'feat: add amazing feature'`)
4. **Push** to the branch (`git push origin feat/amazing-feature`)
5. **Open** a Pull Request

### Development Setup

```bash
# Clone your fork
git clone https://github.com/{your-username}/{repo}.git

# Install dependencies
npm install

# Run tests
npm test

# Start dev server
npm run dev
```

---

## License

Distributed under the **{License}** license. See [LICENSE](LICENSE) for details.

---

## Acknowledgments

- **Inspired by:** {Project/Person}
- **Contributors:** Thanks to all contributors!
- **Built with:** {Key dependencies}

---

> **Made by {Author}** | [GitHub](https://github.com/{user}) | [Website](https://example.com)
```

---

## Writing Rules

| Rule | Do | Don't |
|------|-----|-------|
| Lead with value | "Ship APIs in minutes" | "This is a tool for..." |
| Voice | Active: "Installs in seconds" | Passive: "Installation is quick" |
| Evidence | Code examples | Paragraphs of description |
| Brevity | Under 4 sentences per paragraph | Walls of text |
| Clarity | Consistent heading levels | Jargon without explanation |
| Completeness | Runnable examples | `TODO: add example` |

### Example Transformations

| Bad | Good |
|-----|------|
| "This library provides functionality for making HTTP requests" | "Make HTTP requests in one line" |
| "Installation is straightforward and quick" | `npm install` — done in 3 seconds |
| "You can use this to create servers" | `createServer()` — spin up a server in 3 lines |

---

## Constraints

| Constraint | Enforcement |
|------------|-------------|
| One file | README.md only, link to docs for depth |
| Under 500 lines | Comprehensive but not exhaustive |
| No broken links | Verify all internal links exist |
| Copy-paste ready | All code examples must be runnable |
| No placeholders | Every section must have real content |

---

## Example Output

```markdown
# express-api-starter

Production-ready Express.js boilerplate with authentication, logging, and testing infrastructure built-in.

[![Build Status](https://github.com/user/express-api-starter/actions/workflows/ci.yml/badge.svg)](https://github.com/user/express-api-starter/actions)
[![npm version](https://badge.fury.io/js/express-api-starter.svg)](https://badge.fury.io/js/express-api-starter)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Features

- **Authentication** — JWT-based auth with refresh tokens
- **Database** — PostgreSQL with Prisma ORM
- **Validation** — Request validation using Zod schemas
- **Testing** — Jest setup with 80%+ coverage baseline
- **Logging** — Structured logging with Pino
- **Error Handling** — Centralized error middleware

## Installation

Requires Node.js 18+ and PostgreSQL 14+.

```bash
npx create-express-api my-api
cd my-api
npm install
```

Copy the example environment file:

```bash
cp .env.example .env
```

Update the database connection string in `.env`.

## Usage

### Quick Start

Start the development server:

```bash
npm run dev
```

API runs on `http://localhost:3000`.

### Basic Example

Create a new route in `src/routes/users.ts`:

```typescript
import { Router } from 'express';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/profile', authenticate, (req, res) => {
  res.json({ user: req.user });
});

export default router;
```

Register the route in `src/app.ts`:

```typescript
import userRoutes from './routes/users';

app.use('/api/users', userRoutes);
```

### Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `PORT` | `3000` | Server port |
| `DATABASE_URL` | — | PostgreSQL connection string |
| `JWT_SECRET` | — | Secret for signing tokens |
| `NODE_ENV` | `development` | Environment mode |
| `LOG_LEVEL` | `info` | Logging verbosity |

## API Reference

### `authenticate`

Middleware that validates JWT tokens. Attaches user to request.

```typescript
import { authenticate } from './middleware/auth';

router.get('/protected', authenticate, (req, res) => {
  // req.user is available
});
```

### `validate`

Request validation middleware using Zod schemas.

```typescript
import { validate } from './middleware/validate';
import { createUserSchema } from './schemas/user';

router.post('/users', validate(createUserSchema), createUserHandler);
```

## Contributing

Contributions welcome! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

Quick start:

1. Fork the repo
2. Create a feature branch (`git checkout -b feat/amazing-feature`)
3. Make your changes
4. Run tests: `npm test`
5. Push and open a pull request

## License

Distributed under the MIT license. See [LICENSE](LICENSE) for details.

## Acknowledgments

- Inspired by [express-generator](https://github.com/expressjs/generator)
- Uses [Prisma](https://prisma.io) for database access
- Testing setup based on [Jest best practices](https://jestjs.io/docs/best-practices)
```
