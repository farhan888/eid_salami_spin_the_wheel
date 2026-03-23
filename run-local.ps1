$ErrorActionPreference = "Stop"

$rootPath = Split-Path -Parent $MyInvocation.MyCommand.Path
$backendPath = Join-Path $rootPath "backend"
$frontendPath = Join-Path $rootPath "frontend"
$pythonExe = Join-Path $rootPath ".venv\Scripts\python.exe"

if (-not (Test-Path $pythonExe)) {
    throw "Python virtual environment not found at $pythonExe"
}

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw "npm is not available in PATH. Install Node.js and try again."
}

if (-not (Test-Path (Join-Path $frontendPath "node_modules"))) {
    throw "Frontend dependencies are missing. Run 'npm install' inside the frontend folder first."
}

$backendCommand = @"
Set-Location '$backendPath'
& '$pythonExe' -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
"@

$frontendCommand = @"
Set-Location '$frontendPath'
`$env:VITE_API_BASE_URL = 'http://localhost:8000/api'
npm run dev -- --host 0.0.0.0 --port 5173
"@

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-ExecutionPolicy",
    "Bypass",
    "-Command",
    $backendCommand
)

Start-Sleep -Seconds 2

Start-Process powershell -ArgumentList @(
    "-NoExit",
    "-ExecutionPolicy",
    "Bypass",
    "-Command",
    $frontendCommand
)

Write-Host "Backend:  http://localhost:8000"
Write-Host "Frontend: http://localhost:5173"
Write-Host "Two PowerShell windows were opened for the local servers."
