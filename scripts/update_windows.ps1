<#
.SYNOPSIS
  Fetches the newest SANA Kernel from GitHub, sets it up again and starts it.
.DESCRIPTION
  This is what the desktop shortcut "SANA Kernel - Cap nhat" runs. Settings, the library and the
  PDFs are kept. When the newest version cannot be fetched, the present one is started.
#>
param([switch]$NoStart)
$root = Split-Path -Parent $PSScriptRoot
Write-Host "Looking for a newer version / Dang tim ban moi"
$before = git -C $root rev-parse --short HEAD
git -C $root pull --ff-only --quiet
if ($LASTEXITCODE -ne 0) {
  Write-Host "Could not update, so the present version is used / Chua cap nhat duoc, dung ban hien co"
}
$after = git -C $root rev-parse --short HEAD
if ($before -eq $after) { Write-Host "Version $after" } else { Write-Host "Updated $before -> $after / Da cap nhat" }
try {
  & (Join-Path $PSScriptRoot "install_windows.ps1") -NoStart:$NoStart
} catch {
  Write-Host "Error / Loi: $($_.Exception.Message)"
  if ($NoStart) { throw }
  # The window would close with the message in it.
  Read-Host "Press Enter to close / Bam Enter de dong"
}
