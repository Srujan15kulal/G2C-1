# PowerShell script to clean up test and debug files before GitHub upload
# Run this script from the project root directory

Write-Host "🧹 Cleaning up test and debug files..." -ForegroundColor Cyan

$projectRoot = "c:\Users\Srujan\Downloads\career.ai-main (1)\career.ai-main\gzc-career-site"
$filesToDelete = @(
    "test-certificates-gen.js",
    "test-gemini-key.js",
    "test-openai-key.js",
    "test-openai-key.ts",
    "verify-api-fallback.ts",
    "verify-certificates.js",
    "verify-logic.js",
    "verify-mocktest.js",
    "verify-stream-fix.js",
    "test-gemini-result.json",
    "test-result.json",
    "output.txt"
)

$deletedCount = 0
$notFoundCount = 0

foreach ($file in $filesToDelete) {
    $filePath = Join-Path $projectRoot $file
    if (Test-Path $filePath) {
        Remove-Item $filePath -Force
        Write-Host "✅ Deleted: $file" -ForegroundColor Green
        $deletedCount++
    } else {
        Write-Host "⏭️  Not found (already deleted?): $file" -ForegroundColor Yellow
        $notFoundCount++
    }
}

Write-Host "`n📊 Summary:" -ForegroundColor Cyan
Write-Host "   Files deleted: $deletedCount" -ForegroundColor Green
Write-Host "   Files not found: $notFoundCount" -ForegroundColor Yellow
Write-Host "`n✅ Cleanup complete! Your code is ready for GitHub." -ForegroundColor Green
Write-Host "`n📝 Next steps:" -ForegroundColor Cyan
Write-Host "   1. Run 'npm run build' to verify everything builds correctly" -ForegroundColor White
Write-Host "   2. Run 'git status' to verify .env.local is not tracked" -ForegroundColor White
Write-Host "   3. Run 'git add .'" -ForegroundColor White
Write-Host "   4. Run 'git commit -m `"Initial commit`"'" -ForegroundColor White
Write-Host "   5. Run 'git push origin main'" -ForegroundColor White
