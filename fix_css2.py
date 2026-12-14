with open('src/app/globals.css', 'r', encoding='utf-8') as f:
    content = f.read()

# The issue: @layer base is not closed before @layer components
# Find ".skip-link:focus {\n    top: var(--space-lg);\n  }\n\n@layer components"
# And replace with ".skip-link:focus {\n    top: var(--space-lg);\n  }\n}\n\n@layer components"
content = content.replace(
    ".skip-link:focus {\n    top: var(--space-lg);\n  }\n\n@layer components",
    ".skip-link:focus {\n    top: var(--space-lg);\n  }\n}\n\n@layer components"
)

with open('src/app/globals.css', 'w', encoding='utf-8', newline='\n') as f:
    f.write(content)

print("Fixed globals.css - added missing closing brace for @layer base")