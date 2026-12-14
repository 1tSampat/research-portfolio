with open('src/app/blog/[slug]/page.tsx', 'rb') as f:
    content = f.read()

# Find the return statement area
idx = content.find(b'return (')
if idx >= 0:
    print(f"Found 'return (' at byte {idx}")
    for i, b in enumerate(content[idx:idx+100]):
        char = chr(b) if 32 <= b < 127 else f"\\x{b:02x}"
        print(f"{idx+i}: {b:02x} {char}")