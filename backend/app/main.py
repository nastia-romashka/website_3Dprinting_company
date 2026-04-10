from fastapi import FastAPI, File, Form, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware

from .schemas import CalculationResponse
from .services.stl_analyzer import analyze_stl

app = FastAPI(title="3D Print Calculator API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/health")
def healthcheck() -> dict:
    return {"status": "ok"}


@app.post("/api/calculate", response_model=CalculationResponse)
async def calculate(
    file: UploadFile = File(...),
    material: str = Form(...),
    color: str = Form(...),
) -> CalculationResponse:
    if not file.filename:
        raise HTTPException(status_code=400, detail="Имя файла отсутствует.")

    if not file.filename.lower().endswith(".stl"):
        raise HTTPException(status_code=400, detail="Поддерживаются только STL-файлы.")

    file_bytes = await file.read()

    try:
        result = analyze_stl(
            file_bytes=file_bytes,
            file_name=file.filename,
            material=material.upper(),
            color=color,
        )
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="Не удалось обработать STL-файл.",
        ) from exc

    return CalculationResponse(**result)
