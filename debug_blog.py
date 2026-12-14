with open('src/app/blog/[slug]/page.tsx', 'rb') as f:
    content = f.read()

for i, b in enumerate(content[3000:3300]):
    char = chr(b) if 32 <= b < 127 else "."
    print(f"{3000+i}: {b:02x} {char}")