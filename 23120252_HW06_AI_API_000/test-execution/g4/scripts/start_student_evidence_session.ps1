<#!
  Launches a visible, local-only evidence session. The script intentionally
  keeps this PowerShell window open after Newman so the student can capture a
  real console screenshot. Secrets are collected only through secure prompts
  and are written only to an ignored .local Postman environment.
#>

$ErrorActionPreference = 'Stop'
$submissionRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path
$hw6Root = (Resolve-Path (Join-Path $submissionRoot '..')).Path
$backendRoot = Join-Path $hw6Root 'eshop-sut\backend'
$adminRoot = Join-Path $hw6Root 'eshop-sut\frontend-admin'
$collection = Join-Path $submissionRoot 'test-execution\g4\collections\HW06_G4_Official.postman_collection.json'
$environment = Join-Path $submissionRoot 'test-execution\g4.1\HW06_G4.screenshot.local.environment.json'
$outputRoot = Join-Path $submissionRoot ('test-execution\g4\evidence\local-screenshot-session\' + (Get-Date -Format 'yyyyMMdd-HHmmss'))
$redactor = Join-Path $submissionRoot 'test-execution\ci\redact_ci_artifacts.js'
$headerVerifier = Join-Path $submissionRoot 'test-execution\ci\verify_ci_evidence.js'
$fixtureBuilder = Join-Path $submissionRoot 'test-execution\g4\scripts\prepare_c_rem_04_fixture.js'
$screenshots = Join-Path $submissionRoot 'test-execution\g4\evidence\screenshots'

function Test-Listening([int]$Port) {
  return $null -ne (Get-NetTCPConnection -State Listen -LocalPort $Port -ErrorAction SilentlyContinue | Select-Object -First 1)
}

Write-Host '=== HW06 local evidence session (test environment only) ===' -ForegroundColor Cyan
Write-Host "Hostname: $env:COMPUTERNAME"
Write-Host 'All API requests from the official collection and C-REM-04 fixture use X-Student-Id: 23120252.'
Write-Host 'The local SQLite database will now be reseeded; no external/production system is touched.' -ForegroundColor Yellow

if (Test-Listening 3000) {
  Write-Host 'Port 3000 is already listening; no database reset or duplicate backend will be started.' -ForegroundColor Yellow
} else {
  Push-Location $backendRoot
  try {
    & node database.js
    $backend = Start-Process -FilePath node -ArgumentList 'server.js' -WorkingDirectory $backendRoot -PassThru
    for ($i = 0; $i -lt 20 -and -not (Test-Listening 3000); $i++) { Start-Sleep -Milliseconds 500 }
    if (-not (Test-Listening 3000)) { throw 'Backend did not start on localhost:3000.' }
    Write-Host "Backend started locally (PID $($backend.Id))."
  } finally { Pop-Location }
}

if (-not (Test-Listening 5173)) {
  Start-Process -FilePath powershell.exe -WorkingDirectory $adminRoot -ArgumentList '-NoExit', '-Command', "Write-Host 'HW06 Admin UI local server'; npm run dev -- --host 127.0.0.1"
  Write-Host 'Admin UI dev server has been launched in a separate visible PowerShell window.'
} else {
  Write-Host 'A Vite server already listens on port 5173; it will be reused.'
}

Write-Host ''
Write-Host 'Enter only the documented local test-user/Admin values at the prompts. Password input is hidden.' -ForegroundColor Yellow
& (Join-Path $PSScriptRoot 'prepare_local_screenshot_environment.ps1') -OutputPath $environment

New-Item -ItemType Directory -Force -Path $outputRoot, $screenshots | Out-Null
Write-Host "Newman output directory: $outputRoot"
Write-Host '=== Running official Newman collection ===' -ForegroundColor Cyan
& newman run $collection -e $environment -r cli,json,htmlextra `
  --reporter-json-export (Join-Path $outputRoot 'official.json') `
  --reporter-htmlextra-export (Join-Path $outputRoot 'official.html')
$newmanExit = $LASTEXITCODE
Write-Host "Newman process exit: $newmanExit (non-zero may be an expected normative failing demonstration)."

& node $redactor $outputRoot $environment
& node $headerVerifier (Join-Path $outputRoot 'official.json')

Write-Host '=== Preparing isolated C-REM-04 fixture ===' -ForegroundColor Cyan
& node $fixtureBuilder $environment (Join-Path $outputRoot 'c-rem-04-fixture.json')
$fixtureExit = $LASTEXITCODE

for ($i = 0; $i -lt 20 -and -not (Test-Listening 5173); $i++) { Start-Sleep -Milliseconds 500 }
Start-Process (Join-Path $outputRoot 'official.html')
Start-Process 'http://127.0.0.1:5173'
Start-Process explorer.exe -ArgumentList $screenshots

Write-Host ''
Write-Host '=== Capture checklist ===' -ForegroundColor Green
Write-Host "1) Capture this full console as g4_newman_console.png in: $screenshots"
Write-Host "   It must show hostname, Newman summary, and the JSON line with student_id_header_verified: true."
Write-Host '2) In the Admin UI, sign in with the same Admin credentials; choose tab Don hang/Orders.'
Write-Host '3) Locate the latest C-REM-04 fixture using the harmless marker shown above, inspect its rendering, then capture c_rem_04_ui_safe_rendering.png.'
Write-Host '4) Do not share any password or JWT in screenshots. The HTML report has been redacted before opening.'
Write-Host "Newman HTML (redacted): $(Join-Path $outputRoot 'official.html')"
Write-Host "Fixture manifest (redacted): $(Join-Path $outputRoot 'c-rem-04-fixture.json')"
Write-Host ''
Read-Host 'Keep this window open for evidence. Press Enter only when you are finished taking screenshots'
