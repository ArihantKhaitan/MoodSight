# Kill any process using port 3003
Write-Host "Stopping any process using port 3003..." -ForegroundColor Yellow

$connections = Get-NetTCPConnection -LocalPort 3003 -ErrorAction SilentlyContinue
if ($connections) {
    $processes = $connections | Select-Object -ExpandProperty OwningProcess -Unique
    foreach ($pid in $processes) {
        try {
            $proc = Get-Process -Id $pid -ErrorAction SilentlyContinue
            if ($proc) {
                Write-Host "Stopping process: $($proc.ProcessName) (PID: $pid)" -ForegroundColor Cyan
                Stop-Process -Id $pid -Force
                Write-Host "Process stopped successfully!" -ForegroundColor Green
            }
        } catch {
            Write-Host "Could not stop process $pid" -ForegroundColor Red
        }
    }
} else {
    Write-Host "No process found using port 3003" -ForegroundColor Green
}

Write-Host ""
Write-Host "You can now run: npm run dev" -ForegroundColor Green

