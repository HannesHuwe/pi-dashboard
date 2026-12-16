
from fastapi import FastAPI
from fastapi.staticfiles import StaticFiles

from app.system import get_system_info

app = FastAPI(
    title="PiControl API",
    description="Backend für das Raspberry Pi Dashboard",
    version="1.0.0"
)


@app.get("/api/health")
def health():
    return {
        "status": "healthy"
    }


@app.get("/api/system")
def system():
    return get_system_info()


# Frontend bereitstellen
# Wichtig: Diese Einbindung muss nach den API-Routen stehen.
app.mount(
    "/",
    StaticFiles(directory="frontend", html=True),
    name="frontend"
)

