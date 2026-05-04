import os

# simulate env (you can change this line to test cases)
os.environ["CORS_ALLOWED_ORIGINS"] = "http://localhost:5173, http://localhost:3000"

_cors_origins_str = os.getenv("CORS_ALLOWED_ORIGINS", "https://biobank-dev.bc2.customers.biocatch.com")

cors_allowed_origins = [
    origin.strip()
    for origin in _cors_origins_str.split(",")
    if origin.strip()
]

print("RAW:", _cors_origins_str)
print("PARSED:", cors_allowed_origins)