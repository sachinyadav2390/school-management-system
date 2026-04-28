import os

directory = 'c:/Users/91979/OneDrive/Desktop/School Management System/frontend/src'

for root, dirs, files in os.walk(directory):
    for file in files:
        if file.endswith('.jsx'):
            filepath = os.path.join(root, file)
            with open(filepath, 'r', encoding='utf-8') as f:
                content = f.read()
            if 'http://localhost:8000' in content:
                content = content.replace('http://localhost:8000', 'http://localhost:8001')
                with open(filepath, 'w', encoding='utf-8') as f:
                    f.write(content)
                print(f"Updated {filepath}")
