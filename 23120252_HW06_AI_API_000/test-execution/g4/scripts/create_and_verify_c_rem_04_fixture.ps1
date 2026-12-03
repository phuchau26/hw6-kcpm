<#
  Minimal visible helper for C-REM-04. It does not reset the local database.
  Credentials are accepted only through hidden prompts and the only persisted
  result is a redacted manifest containing the created order ID and marker.
#>
$ErrorActionPreference = 'Stop'
$submissionRoot = (Resolve-Path (Join-Path $PSScriptRoot '..\..\..')).Path
$environment = Join-Path $submissionRoot 'test-execution\g4.1\HW06_G4.screenshot.local.environment.json'
$fixtureBuilder = Join-Path $PSScriptRoot 'prepare_c_rem_04_fixture.js'
$manifest = Join-Path $submissionRoot 'test-execution\g4\evidence\local-c-rem-04-fixture.json'

function Read-SecretText([string]$Prompt) {
  $secure = Read-Host $Prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}
function Get-EnvironmentValue($Values, [string]$Key) { ($Values | Where-Object key -eq $Key | Select-Object -First 1).value }

Write-Host '=== C-REM-04 local fixture creation (no database reset) ===' -ForegroundColor Cyan
if (-not (Get-NetTCPConnection -State Listen -LocalPort 3000 -ErrorAction SilentlyContinue)) {
  throw 'Local backend localhost:3000 is not running. Start the evidence session backend first.'
}

$template = Get-Content -Raw (Join-Path $submissionRoot 'test-execution\g4.1\HW06_G4.1.environment.template.json') | ConvertFrom-Json
if (-not (Test-Path $environment)) {
  $values = @{}
  foreach ($value in $template.values) { $values[$value.key] = $value }
  $values.base_url.value = 'http://localhost:3000'
  $values.test_user_email.value = Read-Host 'Local test-user email'
  $values.test_user_password.value = Read-SecretText 'Local test-user password (hidden)'
  $values.admin_email.value = Read-Host 'Local Admin email'
  $values.admin_password.value = Read-SecretText 'Local Admin password (hidden)'
  New-Item -ItemType Directory -Force -Path (Split-Path -Parent $environment) | Out-Null
  $utf8NoBom = New-Object System.Text.UTF8Encoding($false)
  [System.IO.File]::WriteAllText($environment, ($template | ConvertTo-Json -Depth 8), $utf8NoBom)
  Write-Host 'Created local environment as UTF-8 without BOM; credential values were not printed.'
} else {
  Write-Host 'Reusing the existing ignored local environment; credentials are not being displayed or rewritten.'
}

& node $fixtureBuilder $environment $manifest
if ($LASTEXITCODE -ne 0) { throw 'Fixture builder failed; no verification was performed.' }
$fixture = Get-Content -Raw $manifest | ConvertFrom-Json
$envValues = (Get-Content -Raw $environment | ConvertFrom-Json).values
$adminEmail = Get-EnvironmentValue $envValues 'admin_email'
$adminPassword = Get-EnvironmentValue $envValues 'admin_password'
$adminLogin = Invoke-RestMethod -Uri 'http://localhost:3000/api/login' -Method Post -ContentType 'application/json' -Headers @{ 'X-Student-Id' = '23120252' } -Body (@{ email = $adminEmail; password = $adminPassword } | ConvertTo-Json)
if (-not $adminLogin.token) { throw 'Admin login did not return a token.' }
$orders = Invoke-RestMethod -Uri 'http://localhost:3000/api/admin/orders' -Method Get -Headers @{ Authorization = "Bearer $($adminLogin.token)"; 'X-Student-Id' = '23120252' }
$match = $orders | Where-Object { $_.id -eq $fixture.order_id -and $_.shipping_address -eq $fixture.shipping_address_marker } | Select-Object -First 1
if (-not $match) { throw 'Admin Orders API did not return the created fixture.' }

Write-Host "VERIFIED: Admin Orders API returned C-REM-04 order ID $($fixture.order_id)." -ForegroundColor Green
Write-Host "Marker: $($fixture.shipping_address_marker)"
Write-Host 'Verification request used X-Student-Id: 23120252. Credentials and JWT were not printed.'
Start-Process 'http://127.0.0.1:5174'
Read-Host 'Keep this window open for your screenshot; press Enter only after inspecting the order in Admin UI'
