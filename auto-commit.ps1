# Auto-Commit Script - Automatically commits and pushes changes at regular intervals
# Usage: .\auto-commit.ps1 -IntervalMinutes 10

param(
    [int]$IntervalMinutes = 10
)

$projectPath = "c:\Vibe Coding\final-lms1"
Set-Location $projectPath

Write-Host "`n╔════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║     AUTO-COMMIT & PUSH TO GITHUB          ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════╝`n" -ForegroundColor Cyan

Write-Host "⚙️  Configuration:" -ForegroundColor Yellow
Write-Host "   Project: $projectPath" -ForegroundColor Gray
Write-Host "   Interval: $IntervalMinutes minutes" -ForegroundColor Gray
Write-Host "   Press Ctrl+C to stop`n" -ForegroundColor Red

$commitCount = 0

while ($true) {
    # Check if there are any changes
    $status = git status --porcelain
    
    $timestamp = Get-Date -Format "HH:mm:ss"
    
    if ($status) {
        Write-Host "[$timestamp] 📝 Changes detected! Processing..." -ForegroundColor Green
        
        # Show what changed
        Write-Host "   Files changed:" -ForegroundColor Gray
        git status --short | ForEach-Object { Write-Host "   $_" -ForegroundColor DarkGray }
        
        # Add all changes
        git add . 2>&1 | Out-Null
        
        # Commit with timestamp
        $commitMsg = "Auto-commit: $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
        git commit -m $commitMsg 2>&1 | Out-Null
        
        # Push to GitHub
        Write-Host "   🚀 Pushing to GitHub..." -ForegroundColor Cyan
        $pushResult = git push 2>&1
        
        $commitCount++
        Write-Host "   ✅ Committed and pushed! (Total commits: $commitCount)`n" -ForegroundColor Green
        
    } else {
        Write-Host "[$timestamp] ⏸️  No changes to commit." -ForegroundColor DarkGray
    }
    
    # Calculate next check time
    $nextCheck = (Get-Date).AddMinutes($IntervalMinutes).ToString("HH:mm:ss")
    Write-Host "   ⏰ Next check at $nextCheck`n" -ForegroundColor DarkCyan
    
    # Wait for specified interval
    Start-Sleep -Seconds ($IntervalMinutes * 60)
}
