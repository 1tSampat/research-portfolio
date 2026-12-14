with open('src/components/layout/footer.tsx', 'r', encoding='latin-1') as f:
    content = f.read()

# Fix the mailto link
content = content.replace(r"href: \mailto:\\", "href: 'mailto:' + siteConfig.email")

# Fix the site name/initials (the standalone backslashes)
content = content.replace("                \\", "                YS")
content = content.replace("              \\", "              K")
content = content.replace("              \\", "              ")

# Fix the copyright line
content = content.replace("              � \\ \\. All rights reserved.", "              © 2024 Y Sampat Kumar. All rights reserved.")

with open('src/components/layout/footer.tsx', 'w', encoding='utf-8') as f:
    f.write(content)

print("Fixed footer.tsx")