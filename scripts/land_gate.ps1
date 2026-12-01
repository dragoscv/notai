<#
Land gate for the notai repo - the `landGate.notai` entry in agentq-config.json.

Why it exists: agentq runs a repo's land gate in a freshly reset slot and installs
dependencies only when the topic's diff touches pnpm-lock.yaml (Restore-LandDeps in
agentq-v2.ps1). A land that does not touch the lockfile therefore reaches the gate with
NO node_modules, so a bare `pnpm ...` gate would fail there and block every land. This
wrapper makes the slot self-sufficient: it installs when node_modules is missing, then
runs the repo's own CI gate and exits with ITS exit code.

What it runs: the two CI `build`-job checks that apply to a bare slot - `pnpm typecheck`
and `pnpm test` (both turbo tasks; turbo's typecheck/test depend on ^build, so the
dependency packages are built first).

Two CI steps are deliberately NOT run here:
  * `pnpm lint` is genuinely RED on main. VERIFIED 2026-12-01 in this freshly installed
    bare slot: `@notai/web#lint` fails with 7 errors (react-hooks/purity, e.g.
    apps/web/src/components/settings/e2e-audit-panel.tsx calls Date.now() during render),
    36 problems total. A gate that is red on main would block every land; re-add lint
    here once main is clean.
  * `pnpm build` needs placeholder DATABASE_URL / SKIP_ENV_VALIDATION env that a bare
    gate slot does not have (see .github/workflows/ci.yml).

Exit 0 = the branch may land. Non-zero = it may not.
#>
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'

# This script lives at <repo>\scripts\land_gate.ps1, so the repo root is its parent.
# Resolve everything from the SCRIPT's directory: the caller's cwd is not our cwd.
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
Write-Host "land_gate: repo root $root"

if (-not (Test-Path (Join-Path $root 'node_modules'))) {
    Write-Host 'land_gate: node_modules missing - installing (pnpm install --frozen-lockfile --prefer-offline)'
    pnpm install --frozen-lockfile --prefer-offline
    if ($LASTEXITCODE -ne 0) {
        Write-Host "land_gate: INSTALL FAILED ($LASTEXITCODE)"
        exit $LASTEXITCODE
    }
    Write-Host 'land_gate: install OK'
} else {
    Write-Host 'land_gate: node_modules present - skipping install'
}

# The CI `build` job checks that need no production build and no env secrets.
foreach ($phase in @('typecheck', 'test')) {
    Write-Host "land_gate: pnpm $phase"
    pnpm $phase
    if ($LASTEXITCODE -ne 0) {
        Write-Host "land_gate: $($phase.ToUpper()) FAILED ($LASTEXITCODE)"
        exit $LASTEXITCODE
    }
}

Write-Host 'land_gate: PASS'
exit $LASTEXITCODE
