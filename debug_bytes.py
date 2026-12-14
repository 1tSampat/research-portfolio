with open('src/app/blog/blog-slug-temp/page.tsx', 'rb') as f:
    content = f.read()

# Find the return statement area
idx = content.find(b'return (')
if idx >= 0:
    print(f"Found 'return (' at byte {idx}")
    # Print 200 bytes around it
    start = max(0, idx - 50)
    for i, b in enumerate(content[start:idx+150]):
        char = chr(b) if 32 <= b < 127 else f"\\x{b:02x}"
        marker = " >>>" if start + i == idx else ""
        print(f"{start+i}: {b:02x} {char}{marker}")