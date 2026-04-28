import urllib.request
import urllib.parse
import json

url = "http://localhost:8001/auth/login"
data = urllib.parse.urlencode({"username": "admin", "password": "admin123"}).encode("utf-8")
req = urllib.request.Request(url, data=data)
try:
    with urllib.request.urlopen(req) as response:
        print(response.read().decode())
except urllib.error.HTTPError as e:
    print(f"HTTPError: {e.code} {e.reason}")
    print(e.read().decode())
except Exception as e:
    print(f"Error: {e}")
