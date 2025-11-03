# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Running the Application
```bash
# Install dependencies
pnpm install

# Start development server (with hot reload)
pnpm dev

# Build for production
pnpm build

# Start production server
pnpm start
```

The development server runs on `http://localhost:3000` by default.

### Inspecting Workflows
```bash
# Open workflow inspector in browser
npx workflow inspect runs --web
```

This provides a web UI to monitor workflow execution, view traces, step inputs/outputs, errors, and retries.

## Architecture Overview

This is a **Hono + Vercel Workflow DevKit** application. Workflows are a critical architectural component.

### Project Structure

```
workflow-engine/
├── src/
│   └── index.ts          # Hono app entry point and API routes
├── workflows/
│   └── *.ts              # Workflow definitions (use "use workflow" directive)
├── nitro.config.ts       # Nitro configuration (enables workflow compilation)
├── tsconfig.json         # TypeScript configuration
├── claude.md             # Workflow DevKit reference documentation
└── package.json          # Dependencies and scripts
```

### Key Components

**Nitro**: Build system that compiles workflows and steps into separate API routes. Configured via `nitro.config.ts` with:
- `srcDir: "src"` - Entry point for Hono app
- `serverEntry: "index.ts"` - Main server file
- `modules: ["workflow/nitro"]` - Enables workflow directives

**Hono**: Web framework providing the HTTP layer. Handles incoming requests and triggers workflows via the `start()` API.

**Workflow DevKit**: Provides durable execution primitives (`"use workflow"`, `"use step"`, `sleep()`, hooks).

### Workflow Architecture

**Critical Pattern**: This application uses Vercel Workflow DevKit for durable, long-running processes. Understanding the workflow/step distinction is essential:

**Workflows** (`"use workflow"`):
- Live in `/workflows` directory
- Orchestrate multi-step processes
- Run in sandboxed environment (no direct I/O)
- Must be deterministic (same inputs = same outputs on replay)
- Can pause/sleep for extended periods without resource consumption
- Resume exactly where they left off after deployments or crashes

**Steps** (`"use step"`):
- Perform side-effecting operations (API calls, database, file system)
- Execute once with results cached in event log
- Auto-retry on failure
- Compiled into separate API routes by Nitro

**Execution Model**:
1. HTTP request triggers workflow via `start(workflowFn, [args])`
2. Workflow executes, calling steps as needed
3. Each step runs separately while workflow suspends (zero resource usage)
4. Step completes → workflow resumes with cached result
5. Workflow can `sleep()` for minutes/days/months
6. On resume, workflow replays using cached step results

### File Organization

- **`/src/index.ts`**: Main Hono application with route handlers. Import and call `start()` here to trigger workflows.
- **`/workflows/*.ts`**: Workflow function definitions. Each file should export async functions marked with `"use workflow"`.
- **Steps**: Can be defined inline within workflow files or imported. Must use `"use step"` directive.

### Important Configuration

**TypeScript** (`tsconfig.json`):
- `module: "NodeNext"` - Required for Workflow DevKit
- `jsx: "react-jsx"` with `jsxImportSource: "hono/jsx"` - Enables Hono JSX support
- `verbatimModuleSyntax: true` - Strict module syntax

**Nitro** (`nitro.config.ts`):
- Minimal config required
- `workflow/nitro` module handles all workflow compilation automatically

## Workflow Development Guidelines

### Starting Workflows from Routes

```typescript
import { start } from "workflow/api";
import { myWorkflow } from "../workflows/my-workflow";

app.post("/api/trigger", async (c) => {
  const data = await c.req.json();
  await start(myWorkflow, [data]);
  return c.json({ status: "started" });
});
```

### Determinism Requirements

Workflows must be deterministic because they resume by replaying code. Avoid:
- Direct API calls (use steps instead)
- File system operations (use steps instead)
- Non-seeded randomness (Workflow DevKit provides seeded Math.random())
- Current timestamps (Workflow DevKit provides deterministic Date)

### When to Use Workflows

Use workflows for processes that:
- Span multiple steps with coordination logic
- Need to survive failures/deployments
- Require waiting periods (minutes to months)
- Need automatic retries for individual operations
- Benefit from built-in observability

Examples: user onboarding sequences, payment processing, data pipelines, AI agent workflows, approval flows.

### Common Workflow Patterns

**Sleep/Delay**:
```typescript
await sleep("5s");
await sleep("3 days");
await sleep("2 months");
```

**External Events (Hooks)**:
```typescript
const hook = defineHook<DataType>();
const listener = hook.create({ token: uniqueId });
const data = await listener; // Pauses until hook.resume() is called
```

**Error Handling**:
```typescript
import { FatalError } from "workflow";

async function myStep() {
  "use step";
  try {
    return await externalAPI.call();
  } catch (error) {
    if (error.code === "PERMANENT_FAILURE") {
      throw new FatalError("Don't retry this");
    }
    throw error; // Will auto-retry
  }
}
```

## Reference Documentation

See `claude.md` for comprehensive Workflow DevKit concepts, execution model details, and API reference.
