<#
  Real Newman screenshot session. Reuses the ignored local environment and
  current localhost SUT state; intentionally never runs database.js.
#>
$ErrorActionPreference = 'Stop'
$submissionRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path
$environment = Join-Path $submissionRoot 'test-execution\g4.1\HW06_G4.screenshot.local.environment.json'
$collection = Join-Path $submissionRoot 'test-execution\g4\collections\HW06_G4_Official.postman_collection.json'
$redactor = Join-Path $submissionRoot 'test-execution\ci\redact_ci_artifacts.js'
$headerVerifier = Join-Path $submissionRoot 'test-execution\ci\verify_ci_evidence.js'
$screenshots = Join-Path $submissionRoot 'test-execution\g4\evidence\screenshots'
$outputRoot = Join-Path $submissionRoot ('test-execution\g4\evidence\local-newman-screenshot\' + (Get-Date -Format 'yyyyMMdd-HHmmss'))

if (-not (Get-NetTCPConnection -State Listen -LocalPort 3000 -ErrorAction SilentlyContinue)) {
  throw 'Local backend localhost:3000 is not listening. Start only server.js first; do not run database.js.'
}
if (-not (Test-Path $environment)) { throw 'Ignored local environment not found. Run the secure environment prompt first.' }
New-Item -ItemType Directory -Force -Path $outputRoot, $screenshots | Out-Null

# Convert the already-entered local environment to UTF-8 without BOM in place.
# Values are never printed.
$text = [System.IO.File]::ReadAllText($environment, [System.Text.Encoding]::UTF8).TrimStart([char]0xFEFF)
[System.IO.File]::WriteAllText($environment, $text, (New-Object System.Text.UTF8Encoding($false)))

Write-Host '=== HW06 Official Newman: real local evidence run ===' -ForegroundColor Cyan
Write-Host "Hostname: $env:COMPUTERNAME"
Write-Host 'Target: local SUT only; existing database state reused (no reset).'
Write-Host 'Collection-level header verification target: X-Student-Id: 23120252'
Write-Host "Output directory: $outputRoot"
Write-Host ''

# Keep the reporter list as one argument. PowerShell otherwise expands the
# comma-separated values and Newman treats them as an invalid reporter name.
& newman run $collection -e $environment --reporters "cli,json,htmlextra" `
  --reporter-cli-no-console `
  --reporter-json-export (Join-Path $outputRoot 'official.json') `
  --reporter-htmlextra-export (Join-Path $outputRoot 'official-failures.html') `
  --reporter-htmlextra-showOnlyFails true `
  --reporter-htmlextra-skipSensitiveData true
$newmanExit = $LASTEXITCODE
Write-Host ''
Write-Host "Newman exit code: $newmanExit (a non-zero value can represent the documented normative-failure demonstration)." -ForegroundColor Yellow

if (-not (Test-Path (Join-Path $outputRoot 'official.json'))) { throw 'Infrastructure failure: Newman did not create official.json; header verification was not run.' }
if (-not (Test-Path (Join-Path $outputRoot 'official-failures.html'))) { throw 'Infrastructure failure: Newman did not create official-failures.html; the browser was not opened.' }
& node $redactor $outputRoot $environment
& node $headerVerifier (Join-Path $outputRoot 'official.json')
Write-Host "Redacted failure-only HTML report: $(Join-Path $outputRoot 'official-failures.html')"
Write-Host "Save console screenshot as: $(Join-Path $screenshots 'g4_newman_console.png')"
Write-Host "Save HTML failures screenshot as: $(Join-Path $screenshots 'g4_core_failures.png')"

Start-Process (Join-Path $outputRoot 'official-failures.html')
Start-Process explorer.exe -ArgumentList $screenshots
Read-Host 'Keep this terminal visible for g4_newman_console.png. Press Enter only after both screenshots are captured'
