files = [
    "src/app/page.tsx",
    "src/app/publications/page.tsx",
    "src/app/projects/page.tsx",
]

# The pattern is: single-quote, double-quote, single-quote, double-quote, single-quote
bad = "'" + '"' + "'" + '"' + "'"
good = "'"

for f in files:
    with open(f, 'r', encoding='latin-1') as file:
        content = file.read()
    
    # Replace the corrupted quotes
    content = content.replace(bad, good)
    
    with open(f, 'w', encoding='utf-8') as file:
        file.write(content)
    
    print("Fixed: " + f)