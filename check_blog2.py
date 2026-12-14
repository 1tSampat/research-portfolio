with open('src/app/blog/[slug]/page.tsx', 'rb') as f:
    content = f.read()

# Check first 100 bytes
print("First 100 bytes:")
for i, b in enumerate(content[:100]):
    char = chr(b) if 32 <= b < 127 else f"\\x{b:02x}"
    print(f"{i}: {b:02x} {char}")

print("\n---")

# Check if there's a BOM
if content[:3] == b'\xef\xbb\xbf':
    print("UTF-8 BOM detected!")
elif content[:2] == b'\xff\xfe' or content[:2] == b'\xfe\xff':
    print("UTF-16 BOM detected!")
else:
    print("No BOM detected")

# Check line endings
lines = content.split(b'\n')
print(f"\nTotal lines: {len(lines)}")
print(f"Line 1: {lines[0][:80]}")