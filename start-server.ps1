# Start Next.js Development Server
Write-Host "Starting Next.js development server on port 3003..." -ForegroundColor Green
Write-Host ""

# Set error action preference
$ErrorActionPreference = "Continue"

# Change to project directory
Set-Location $PSScriptRoot

# Start the dev server
npm run dev

