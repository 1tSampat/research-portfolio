$c = Get-Content 'src/app/page.tsx' -Raw -Encoding UTF8
$c = $c -replace "'\"'\"'", "'"
Set-Content 'src/app/page.tsx' $c -Encoding UTF8
Write-Host 'Fixed page.tsx'