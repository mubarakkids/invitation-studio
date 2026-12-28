$root = Split-Path -Parent $PSScriptRoot
$backupRoot = Join-Path $root "backups"
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"

New-Item -ItemType Directory -Force -Path $backupRoot | Out-Null
$archive = Join-Path $backupRoot "pb_data-$stamp.zip"
Compress-Archive -Path (Join-Path $root "pb_data") -DestinationPath $archive -Force
Write-Host "Backup dibuat: $archive"
