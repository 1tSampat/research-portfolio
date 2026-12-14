with open('src/content.config.ts', 'r', encoding='latin-1') as f:
    content = f.read()

# Fix the tagline with special characters
content = content.replace("tagline: 'Strong-Field Physics � COLTRIMS � Molecular Dynamics',", "tagline: 'Strong-Field Physics · COLTRIMS · Molecular Dynamics',")

with open('src/content.config.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed content.config.ts")