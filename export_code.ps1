$basePath = "C:\Users\karti\OneDrive\Desktop\AQI web"
$outputPath = "C:\Users\karti\OneDrive\Desktop\AIR_OS_Complete_Code.md"
$zipPath = "C:\Users\karti\OneDrive\Desktop\AIR_OS_Complete_Source.zip"

If (Test-Path $outputPath) { Remove-Item $outputPath }
If (Test-Path $zipPath) { Remove-Item $zipPath }

# Define target files and folders
$targets = @("src", "index.html", "package.json", "tailwind.config.js", "vite.config.js", "postcss.config.js")

# 1. Create the Markdown Compilation
Add-Content -Path $outputPath -Value "# AIR OS - Complete Frontend Source Code`n`nThis document contains the entire structured source code for the AIR OS application.`n"

foreach ($target in $targets) {
    $fullPath = Join-Path $basePath $target
    if (Test-Path $fullPath) {
        $files = Get-ChildItem -Path $fullPath -Recurse -File -ErrorAction SilentlyContinue | Where-Object { $_.Extension -match '\.(jsx?|css|html|json)$' }
        if ($files -eq $null) {
            # Single file case
            $files = Get-Item $fullPath
        }
        foreach ($f in $files) {
            $relativePath = $f.FullName.Replace($basePath + "\", "")
            $ext = $f.Extension.TrimStart('.')
            if ($ext -eq 'jsx') { $ext = 'javascript' }
            if ($ext -eq 'js') { $ext = 'javascript' }
            
            Add-Content -Path $outputPath -Value "## File: $relativePath`n``````$ext"
            Get-Content -Path $f.FullName -Raw | Add-Content -Path $outputPath
            Add-Content -Path $outputPath -Value "```````n"
        }
    }
}

# 2. Create the ZIP Archive
Compress-Archive -Path $targets -DestinationPath $zipPath -Force

Write-Host "Export completed successfully!"
