# Quick Commit PowerShell Script
# Usage: .\quick-commit.ps1 -Message "Your commit message"

param(
    [string]$Message = "Update: work in progress"
)

# Navigate to project directory
Set-Location "c:\Vibe Coding\final-lms1"

Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "   Quick Commit & Push to GitHub" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Show current status
Write-Host "📋 Current changes:" -ForegroundColor Yellow
git status --short
Write-Host ""

# Add all changes
Write-Host "[1/3] 📝 Adding all changes..." -ForegroundColor Green
git add .

# Commit with timestamp
Write-Host "[2/3] 💾 Committing changes..." -ForegroundColor Green
$timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
$fullMessage = "$Message [$timestamp]"
git commit -m $fullMessage

# Push to GitHub
Write-Host "[3/3] 🚀 Pushing to GitHub..." -ForegroundColor Green
git push

Write-Host "`n========================================" -ForegroundColor Green
Write-Host "   ✅ SUCCESS! Changes pushed to GitHub" -ForegroundColor Green
Write-Host "========================================`n" -ForegroundColor Green

# Show last commit
Write-Host "Last commit:" -ForegroundColor Cyan
git log -1 --oneline
Write-Host ""
