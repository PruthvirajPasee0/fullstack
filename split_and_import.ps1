# PowerShell script to split large SQL file and import in chunks
# This avoids the max_allowed_packet issue entirely

param(
    [string]$sqlFile = "buqmyidt_pets24x7.sql",
    [string]$dbHost = "localhost",
    [string]$dbUser = "root",
    [string]$dbPassword = "",
    [string]$dbName = "buqmyidt_pets24x7"
)

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host "SQL File Splitter and Importer" -ForegroundColor Cyan
Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

if (-not (Test-Path $sqlFile)) {
    Write-Host "Error: SQL file not found: $sqlFile" -ForegroundColor Red
    exit 1
}

Write-Host "Reading SQL file: $sqlFile" -ForegroundColor Yellow

# Read the SQL file
$content = Get-Content $sqlFile -Raw

# Split by statement (semicolons at end of lines)
$statements = $content -split ';\s*\r?\n' | Where-Object { $_.Trim() -ne '' }

Write-Host "Found $($statements.Count) SQL statements" -ForegroundColor Green
Write-Host ""

# Get password if not provided
if (-not $dbPassword) {
    $securePassword = Read-Host "Enter MySQL password" -AsSecureString
    $BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($securePassword)
    $dbPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)
}

# Create temporary SQL files in batches
$batchSize = 50
$batchCount = [Math]::Ceiling($statements.Count / $batchSize)
$tempFiles = @()

Write-Host "Creating $batchCount batch files..." -ForegroundColor Yellow

for ($i = 0; $i -lt $batchCount; $i++) {
    $start = $i * $batchSize
    $end = [Math]::Min(($i + 1) * $batchSize - 1, $statements.Count - 1)
    
    $batchStatements = $statements[$start..$end]
    $tempFile = "temp_import_batch_$i.sql"
    
    # Add USE database statement
    "USE $dbName;`n" | Out-File $tempFile -Encoding UTF8
    
    # Add statements with semicolons
    foreach ($stmt in $batchStatements) {
        "$stmt;`n" | Out-File $tempFile -Append -Encoding UTF8
    }
    
    $tempFiles += $tempFile
    Write-Host "  Created batch $($i + 1)/$batchCount" -ForegroundColor Gray
}

Write-Host ""
Write-Host "Importing batches..." -ForegroundColor Yellow
Write-Host ""

$errorCount = 0
$successCount = 0

for ($i = 0; $i -lt $tempFiles.Count; $i++) {
    $tempFile = $tempFiles[$i]
    $percent = [Math]::Round((($i + 1) / $tempFiles.Count) * 100)
    
    Write-Host "  [$percent%] Importing batch $($i + 1)/$($tempFiles.Count)..." -ForegroundColor Cyan -NoNewline
    
    # Import using mysql command
    $cmd = "mysql -h $dbHost -u $dbUser"
    if ($dbPassword) {
        $cmd += " -p$dbPassword"
    }
    $cmd += " < $tempFile"
    
    $result = Invoke-Expression $cmd 2>&1
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host " ✓" -ForegroundColor Green
        $successCount++
    } else {
        Write-Host " ✗" -ForegroundColor Red
        Write-Host "    Error: $result" -ForegroundColor Red
        $errorCount++
    }
    
    # Clean up temp file
    Remove-Item $tempFile -ErrorAction SilentlyContinue
}

Write-Host ""
Write-Host "==================================================" -ForegroundColor Cyan

if ($errorCount -eq 0) {
    Write-Host "Import Completed Successfully!" -ForegroundColor Green
    Write-Host "All $successCount batches imported without errors" -ForegroundColor Green
} else {
    Write-Host "Import completed with $errorCount errors" -ForegroundColor Yellow
    Write-Host "$successCount batches succeeded" -ForegroundColor Yellow
}

Write-Host "==================================================" -ForegroundColor Cyan
Write-Host ""

pause
