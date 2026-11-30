// Root test-workspace entry point. The unit tests live in the web app
// (`apps/web/src/lib/*.test.ts`, run by `apps/web/vitest.config.ts`); listing the
// project here gives one command from the repository root —
//
//     pnpm exec vitest run
//
// — alongside the package-scoped `pnpm test` (Turborepo). Only apps that ship a
// vitest config belong in this list; a project with no tests would otherwise make
// the whole run fail.
import { defineWorkspace } from 'vitest/config';

export default defineWorkspace(['apps/web']);
