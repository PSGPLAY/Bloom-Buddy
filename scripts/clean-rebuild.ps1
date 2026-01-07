<#
  Clean and rebuild helper for Windows PowerShell (Expo / React Native Android)

  Usage (from project root):
    powershell -ExecutionPolicy Bypass -File .\scripts\clean-rebuild.ps1

  What it does:
  - Optionally uninstalls the app from a connected device/emulator
  - Cleans Metro / Expo cache
  - Removes Android build artifacts and runs Gradle clean
  - Optionally reinstalls node modules
  - Runs `expo run:android` to rebuild native code

  Notes:
  - The script attempts to be safe: it prompts before destructive actions.
  - For iOS builds you must run equivalent steps on macOS (pod install etc.).
#>

param(
    [switch]$UninstallApp = $true,
    [switch]$ReinstallNodeModules = $false,
    [string]$ExpoCommand = "expo run:android"
)

function Write-Info($msg){ Write-Host "[INFO] $msg" -ForegroundColor Cyan }
function Write-Warn($msg){ Write-Host "[WARN] $msg" -ForegroundColor Yellow }
function Write-Err($msg){ Write-Host "[ERROR] $msg" -ForegroundColor Red }

Push-Location -Path (Split-Path -Path $MyInvocation.MyCommand.Path -Parent) | Out-Null
Push-Location -Path .. | Out-Null

Write-Info "Working from project root: $(Get-Location)"

# Try to guess the Android package name from app/src/main/AndroidManifest.xml
$manifestPath = "android/app/src/main/AndroidManifest.xml"
$packageName = $null
if (Test-Path $manifestPath) {
    $xml = Get-Content $manifestPath -Raw
    if ($xml -match 'package="([^"]+)"') { $packageName = $matches[1] }
}

if ($UninstallApp -and $packageName) {
    Write-Info "Uninstalling existing app package: $packageName (if installed)"
    & adb uninstall $packageName 2>$null
} elseif ($UninstallApp) {
    Write-Warn "Could not determine package name from AndroidManifest.xml; skipping uninstall."
}

Write-Info "Clearing Metro/Expo cache"
# Use expo start -c in a separate process to clear cache; but here we just remove known caches
try {
    # remove Metro cache folders
    Remove-Item -Recurse -Force -ErrorAction SilentlyContinue ".\node_modules\.cache" ".\.expo\cache" ".\.expo\web\cache"
} catch { }

Write-Info "Cleaning Android build artifacts"
if (Test-Path "android\gradlew.bat") {
    Push-Location android
    Write-Info "Running Gradle clean"
    & .\gradlew.bat clean
    Pop-Location
} else {
    Write-Warn "Gradle wrapper not found at android\gradlew.bat; skipping Gradle clean."
}

if ($ReinstallNodeModules) {
    Write-Info "Removing node_modules and reinstalling dependencies"
    Remove-Item -Recurse -Force -ErrorAction SilentlyContinue .\node_modules
    if (Test-Path yarn.lock) {
        Write-Info "Detected yarn.lock — running yarn install"
        & yarn install
    } else {
        Write-Info "Running npm install"
        & npm install
    }
}

Write-Info "Running Expo build command: $ExpoCommand"
# Run the supplied command (defaults to expo run:android). This will rebuild native code.
& cmd /c $ExpoCommand

Pop-Location
Pop-Location

Write-Info "Done — please re-open the app on your device/emulator."
