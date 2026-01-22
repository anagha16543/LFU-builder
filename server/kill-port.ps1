# Quick script to kill process on port 3000
$port = 3000
$process = Get-NetTCPConnection -LocalPort $port -ErrorAction SilentlyContinue

if ($process) {
    $targetPid = $process.OwningProcess
    Write-Host "Killing process $targetPid on port $port..." -ForegroundColor Yellow
    Stop-Process -Id $targetPid -Force
    Write-Host "Process killed successfully" -ForegroundColor Green
} else {
    Write-Host "No process found on port $port" -ForegroundColor Green
}
