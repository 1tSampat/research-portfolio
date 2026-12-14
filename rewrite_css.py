with open('src/app/globals.css', 'r', encoding='utf-8') as f:
    content = f.read()

# The issue might be @media inside @layer. Let's move @media out of @layer base
# Find the @media block inside @layer base and move it after @layer base closes

# First, let's just rewrite the entire file with a cleaner structure
# Split into @layer base (without @media), @media, @layer components

# Extract the @media block
import re

# Find @media (prefers-reduced-motion: reduce) block
media_pattern = r'(\s*@media \(prefers-reduced-motion: reduce\) \{\s*html \{\s*scroll-behavior: auto;\s*\}\s*\})'
media_match = re.search(media_pattern, content)
if media_match:
    media_block = media_match.group(1)
    print("Found media block:")
    print(repr(media_block))
    # Remove it from content
    content = content.replace(media_block, '')
    print("Removed media block")

# Now find the closing of @layer base and add the media block after it
# The @layer base should end before @layer components
content = content.replace(
    '.skip-link:focus {\n    top: var(--space-lg);\n  }\n}\n\n@layer components',
    '.skip-link:focus {\n    top: var(--space-lg);\n  }\n}\n\n' + media_block + '\n\n@layer components'
)

with open('src/app/globals.css', 'w', encoding='utf-8', newline='\n') as f:
    f.write(content)

print("Rewrote globals.css with @media outside @layer base")