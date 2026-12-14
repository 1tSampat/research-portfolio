with open('src/app/blog/[slug]/page.tsx', 'r', encoding='latin-1') as f:
    content = f.read()

# Rewrite as clean UTF-8
with open('src/app/blog/[slug]/page.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Rewritten blog slug page as UTF-8")