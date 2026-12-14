$url = 'https://github.com/cli/cli/releases/download/v2.107.0/gh_2.107.0_windows_amd64.zip'
$out = 'C:\Users\sampa\Downloads\gh.zip'
$dest = 'C:\Users\sampa\Downloads\gh'

Write-Host "Downloading GitHub CLI..."
Invoke-WebRequest -Uri $url -OutFile $out

Write-Host "Extracting..."
Expand-Archive -Path $out -DestinationPath $dest -Force

Write-Host "Adding to user PATH..."
$ghPath = "$dest\bin"
$currentPath = [Environment]::GetEnvironmentVariable("Path", "User")
if ($currentPath -notlike "*$ghPath*") {
    [Environment]::SetEnvironmentVariable("Path", $currentPath + ";$ghPath", "User")
    Write-Host "Added $ghPath to user PATH"
} else {
    Write-Host "PATH already contains $ghPath"
}

Write-Host "Done! Restart your terminal to use 'gh'."