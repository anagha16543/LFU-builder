# PowerShell script to start the server
# This script will kill any existing process on port 3000 first

$port = 3000

# Ensure we are in the script's directory so node can find server.js
Set-Location $PSScriptRoot


Write-Host "Checking for existing server on port $port..." -ForegroundColor Yellow

# Find and kill existing process on port 3000
$existing = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue
if ($existing) {
    $pid = $existing.OwningProcess
    Write-Host "Found existing process (PID: $pid) on port $port. Stopping it..." -ForegroundColor Yellow
    Stop-Process -Id $pid -Force -ErrorAction SilentlyContinue
    Start-Sleep -Seconds 1
}

Write-Host "Starting server..." -ForegroundColor Green
node server.js
