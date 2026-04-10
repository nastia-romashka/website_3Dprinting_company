const API_URL = "http://localhost:8000/api/calculate";

export async function calculateModel({ file, material, color }) {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("material", material);
  formData.append("color", color);

  const response = await fetch(API_URL, {
    method: "POST",
    body: formData
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Ошибка при расчете модели.");
  }

  return data;
}
