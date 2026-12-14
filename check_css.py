with open('src/app/globals.css', 'rb') as f:
    content = f.read()

# Find the area around line 54-56
idx = content.find(b'@layer components')
if idx >= 0:
    print(f"Found '@layer components' at byte {idx}")
    for i, b in enumerate(content[idx-50:idx+50]):
        char = chr(b) if 32 <= b < 127 else f"\\x{b:02x}"
        print(f"{idx-50+i}: {b:02x} {char}")