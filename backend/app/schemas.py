from pydantic import BaseModel


class DimensionsMm(BaseModel):
    x: float
    y: float
    z: float


class CalculationResponse(BaseModel):
    file_name: str
    material: str
    color: str
    dimensions_mm: DimensionsMm
    volume_mm3: float
    volume_cm3: float
    price_rub: float
    is_watertight: bool
