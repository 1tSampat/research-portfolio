with open('src/app/globals.css', 'r', encoding='utf-8') as f:
    content = f.read()

# The issue is an extra closing brace before @layer components
# Find and fix: "}\n}\n\n@layer components" -> "}\n\n@layer components"
content = content.replace("}\n}\n\n@layer components", "}\n\n@layer components")

with open('src/app/globals.css', 'w', encoding='utf-8', newline='\n') as f:
    f.write(content)

print("Fixed globals.css")