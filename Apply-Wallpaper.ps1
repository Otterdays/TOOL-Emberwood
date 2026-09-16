$ErrorActionPreference = 'Stop'
$wallpaperRoot = $PSScriptRoot
$candidates = @(
  "$env:LOCALAPPDATA\Programs\Lively Wallpaper\lively.exe",
  "$env:ProgramFiles\Lively Wallpaper\lively.exe",
  "${env:ProgramFiles(x86)}\Lively Wallpaper\lively.exe"
)
$livelyExe = $candidates | Where-Object { Test-Path -LiteralPath $_ } | Select-Object -First 1
if (-not $livelyExe) { throw 'Finish installing Lively Wallpaper first, then run this script again.' }

$build = Join-Path $wallpaperRoot 'tools\build.cjs'
if (Get-Command node -ErrorAction SilentlyContinue) {
  & node $build
  if ($LASTEXITCODE) { throw 'tools/build.cjs failed.' }
}

$libraryRoot = Join-Path $env:LOCALAPPDATA 'Lively Wallpaper\Library\wallpapers\emberwood-custom'
New-Item -ItemType Directory -Path $libraryRoot -Force | Out-Null
$packageFiles = Get-Content -LiteralPath (Join-Path $wallpaperRoot 'tools\package-files.json') -Raw | ConvertFrom-Json
foreach ($asset in $packageFiles) {
  $source = Join-Path $wallpaperRoot $asset
  if (-not (Test-Path -LiteralPath $source)) {
    if ($asset -eq 'campfire.wav') { continue }
    throw "Missing package file: $asset"
  }
  Copy-Item -LiteralPath $source -Destination $libraryRoot -Force
}
# Merge new controls into Lively's saved per-display settings, retaining preferences.
$savedRoot = Join-Path $env:LOCALAPPDATA 'Lively Wallpaper\Library\SaveData\wpdata\emberwood-custom'
$defaults = Get-Content -LiteralPath (Join-Path $wallpaperRoot 'LivelyProperties.json') -Raw | ConvertFrom-Json
Get-ChildItem -LiteralPath $savedRoot -Recurse -Filter 'LivelyProperties.json' -ErrorAction SilentlyContinue | ForEach-Object {
  $savedFile = $_.FullName
  $saved = Get-Content -LiteralPath $savedFile -Raw | ConvertFrom-Json
  foreach ($property in $defaults.PSObject.Properties) {
    $previous = $saved.PSObject.Properties[$property.Name]
    $control = $property.Value | ConvertTo-Json -Depth 8 | ConvertFrom-Json
    if ($previous) { $control.value = $previous.Value.value }
    $saved | Add-Member -NotePropertyName $property.Name -NotePropertyValue $control -Force
  }
  $saved | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $savedFile -Encoding UTF8
}
Start-Process -FilePath $livelyExe -WindowStyle Hidden
Start-Sleep -Seconds 8
Start-Process -FilePath $livelyExe -ArgumentList @('closewp','--monitor','1') -WindowStyle Hidden -Wait
Start-Process -FilePath $livelyExe -ArgumentList @('setwp','--file',('"' + $libraryRoot + '"')) -WindowStyle Hidden
Write-Output 'Sent Emberwood to Lively Wallpaper.'
