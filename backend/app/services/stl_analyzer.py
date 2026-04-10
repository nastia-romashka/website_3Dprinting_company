from __future__ import annotations

from io import BytesIO

import trimesh

PRICE_PLA_PER_CM3 = 10.0
PRICE_ABS_PER_CM3 = 7.0

MATERIAL_PRICES = {
    "PLA": PRICE_PLA_PER_CM3,
    "ABS": PRICE_ABS_PER_CM3,
}


def _round_value(value: float) -> float:
    return round(float(value), 2)


def _round_price(value: float) -> int:
    return round(float(value))


def analyze_stl(file_bytes: bytes, file_name: str, material: str, color: str) -> dict:
    if not file_bytes:
        raise ValueError("Файл пустой.")

    if material not in MATERIAL_PRICES:
        raise ValueError("Поддерживаются только материалы PLA и ABS.")

    loaded = trimesh.load(BytesIO(file_bytes), file_type="stl")

    if isinstance(loaded, trimesh.Scene):
        geometries = [geometry for geometry in loaded.geometry.values() if not geometry.is_empty]
        if not geometries:
            raise ValueError("Не удалось прочитать STL или модель пустая.")
        mesh = trimesh.util.concatenate(geometries)
    else:
        mesh = loaded

    if mesh.is_empty:
        raise ValueError("Не удалось прочитать STL или модель пустая.")

    min_corner, max_corner = mesh.bounds
    extents = max_corner - min_corner

    volume_mm3 = abs(mesh.volume)
    volume_cm3 = volume_mm3 / 1000.0
    price_rub = volume_cm3 * MATERIAL_PRICES[material]

    return {
        "file_name": file_name,
        "material": material,
        "color": color,
        "dimensions_mm": {
            "x": _round_value(extents[0]),
            "y": _round_value(extents[1]),
            "z": _round_value(extents[2]),
        },
        "volume_mm3": _round_value(volume_mm3),
        "volume_cm3": _round_value(volume_cm3),
        "price_rub": _round_price(price_rub),
        "is_watertight": bool(mesh.is_watertight),
    }
