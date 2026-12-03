param(
  [string]$OutputPath = "$PSScriptRoot\..\..\g4.1\HW06_G4.screenshot.local.environment.json"
)

$template = Join-Path $PSScriptRoot '..\..\g4.1\HW06_G4.1.environment.template.json'
if (-not (Test-Path $template)) { throw "Environment template not found: $template" }

function Read-SecretText([string]$Prompt) {
  $secure = Read-Host $Prompt -AsSecureString
  $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($secure)
  try { return [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
  finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

$environment = Get-Content -Raw $template | ConvertFrom-Json
$values = @{}
foreach ($value in $environment.values) { $values[$value.key] = $value }

$values.base_url.value = Read-Host 'Base URL (Enter for http://localhost:3000)'
if (-not $values.base_url.value) { $values.base_url.value = 'http://localhost:3000' }
$values.test_user_email.value = Read-Host 'Test-user email'
$values.test_user_password.value = Read-SecretText 'Test-user password (hidden)'
$values.admin_email.value = Read-Host 'Admin email'
$values.admin_password.value = Read-SecretText 'Admin password (hidden)'

$directory = Split-Path -Parent $OutputPath
New-Item -ItemType Directory -Force -Path $directory | Out-Null
$environment | ConvertTo-Json -Depth 8 | Set-Content -Encoding UTF8 $OutputPath
Write-Host "Local environment created: $OutputPath"
Write-Host 'Passwords and tokens were not printed. This .local. file is gitignored; remove it after the screenshot session.'
