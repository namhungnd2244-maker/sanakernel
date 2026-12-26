<#
.SYNOPSIS
  Sets up the SANA Kernel workbench on this Windows computer, without administrator rights.
.DESCRIPTION
  Creates a private Python environment in this folder, remembers the library and the contact
  address, and puts a shortcut on the desktop. Run it again at any time to update.
.PARAMETER Registry
  A library file, the PRKI-NETWORK database, or a folder that contains it. It is only read.
  Without it, a SANA-library.json in Downloads is used. The library can also be chosen later in the page.
.PARAMETER Email
  Contact address that Crossref and PubMed ask for. It is stored on this computer only.
#>
param(
  [string]$Registry = "",
  [string]$Email = "",
  [switch]$NoShortcut,
  [switch]$NoStart
)
$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location -LiteralPath $root

# An open workbench would keep the old version running, and its files locked.
Get-CimInstance Win32_Process | Where-Object { $_.ExecutablePath -and $_.CommandLine -like "*sana-web*" -and $_.CommandLine -like "*$root*" } |
  ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }

$python = $null
foreach ($name in @("python", "py")) {
  if (Get-Command $name -ErrorAction SilentlyContinue) {
    # The Microsoft Store placeholder is also called python, but only prints an error.
    try { & $name -c "import sys; sys.exit(sys.version_info < (3, 9))" 2>$null } catch { continue }
    if ($LASTEXITCODE -eq 0) { $python = $name; break }
  }
}
if (-not $python) { throw "Python 3.9 or newer is needed. Install it from https://www.python.org/downloads/ and run this again." }

# ASCII only: Windows PowerShell 5.1 would garble Vietnamese accents in this file.
Write-Host "1/4  Preparing Python / Dang chuan bi Python"
$scripts = Join-Path $root ".venv\Scripts"
if (-not (Test-Path -LiteralPath (Join-Path $scripts "python.exe"))) {
  & $python -m venv .venv
  if ($LASTEXITCODE -ne 0) { throw "The Python environment could not be created." }
}
Write-Host "2/4  Installing, 1 to 3 minutes / Dang cai dat, mat 1 den 3 phut"
& (Join-Path $scripts "python.exe") -m pip install --quiet --disable-pip-version-check -e .
if ($LASTEXITCODE -ne 0) { throw "The installation failed; see the messages above." }

Write-Host "3/4  Saving the settings / Dang luu cai dat"
$web = Join-Path $scripts "sana-web.exe"
$options = @("--remember")
$library = $null
if ($Registry -and (Test-Path -LiteralPath $Registry -PathType Container)) {
  $library = Get-ChildItem -LiteralPath $Registry -Recurse -File -Filter "prki-dev.sqlite" -ErrorAction SilentlyContinue | Select-Object -First 1
} elseif ($Registry -and (Test-Path -LiteralPath $Registry)) {
  $library = Get-Item -LiteralPath $Registry
}
if ($Registry -and -not $library) { Write-Host "No library at $Registry; looking in Downloads / Khong thay thu vien, dang tim trong Downloads" }
if (-not $library) {
  $downloads = (New-Object -ComObject Shell.Application).NameSpace("shell:Downloads")
  if ($downloads) {
    $library = Get-ChildItem -LiteralPath $downloads.Self.Path -File -Filter "SANA-library*.json" -ErrorAction SilentlyContinue |
      Sort-Object LastWriteTime | Select-Object -Last 1
  }
}
if ($library) {
  # Kept beside the settings, so that tidying Downloads does not disconnect it.
  $file = $library.FullName
  if ($library.Extension -eq ".json") {
    $file = Join-Path $HOME ".sana-kernel\library.json"
    New-Item -ItemType Directory -Force -Path (Split-Path -Parent $file) | Out-Null
    if ($library.FullName -ne $file) { Copy-Item -LiteralPath $library.FullName -Destination $file -Force }
  }
  $options += @("--library", $file)
} else {
  Write-Host "No library yet: choose the file later in the page / Chua co thu vien: chon tep sau trong trang"
}
if ($Email) { $options += @("--email", $Email) }
& $web @options
if ($LASTEXITCODE -ne 0) { throw "The settings were not saved; see the message above." }

if (-not $NoShortcut) {
  $path = Join-Path ([Environment]::GetFolderPath("Desktop")) "SANA Kernel.lnk"
  $shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($path)
  $shortcut.TargetPath = $web
  $shortcut.WorkingDirectory = $root
  $shortcut.Description = "SANA Kernel workbench"
  $shortcut.Save()
  Write-Host "Shortcut created: $path"
  # A second one that fetches the newest version and starts it.
  $path = Join-Path ([Environment]::GetFolderPath("Desktop")) "SANA Kernel - Cap nhat.lnk"
  $shortcut = (New-Object -ComObject WScript.Shell).CreateShortcut($path)
  $shortcut.TargetPath = Join-Path $env:SystemRoot "System32\WindowsPowerShell\v1.0\powershell.exe"
  $shortcut.Arguments = "-NoProfile -ExecutionPolicy Bypass -File `"$(Join-Path $PSScriptRoot 'update_windows.ps1')`""
  $shortcut.WorkingDirectory = $root
  $shortcut.Description = "Update SANA Kernel"
  $shortcut.Save()
  Write-Host "Shortcut created: $path"
}
if (-not $NoStart) {
  Write-Host "4/4  Opening SANA Kernel in the browser / Dang mo SANA Kernel trong trinh duyet"
  & $web
}
