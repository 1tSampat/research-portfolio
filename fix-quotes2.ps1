$files = @(
    "src/app/blog/page.tsx",
    "src/app/contact/page.tsx",
    "src/app/cv/page.tsx",
    "src/app/page.tsx",
    "src/app/publications/page.tsx",
    "src/app/projects/page.tsx"
)

foreach ($f in $files) {
    $c = Get-Content $f -Raw
    # The pattern is: single-quote, double-quote, single-quote, double-quote, single-quote
    $c = $c -replace "'\"'\"'", "'"
    Set-Content $f $c
    Write-Host "Fixed: $f"
}