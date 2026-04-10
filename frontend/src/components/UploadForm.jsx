import { calculateModel } from "../api";

const MATERIAL_OPTIONS = [
  { value: "PLA", label: "PLA (экологичный)" },
  { value: "ABS", label: "ABS (прочный)" }
];

const COLOR_OPTIONS = [
  { value: "Белый", label: "Белый" },
  { value: "Черный", label: "Черный" },
  { value: "Серый", label: "Серый" },
  { value: "Красный", label: "Красный" },
  { value: "Синий", label: "Синий" }
];

function UploadForm({
  selectedFile,
  setSelectedFile,
  selectedMaterial,
  setSelectedMaterial,
  selectedColor,
  setSelectedColor,
  setResult,
  isLoading,
  setIsLoading,
  error,
  setError
}) {
  const handleFileChange = (event) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    setResult(null);
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError("Сначала выбери STL-файл.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const data = await calculateModel({
        file: selectedFile,
        material: selectedMaterial,
        color: selectedColor
      });
      setResult(data);
    } catch (submitError) {
      setResult(null);
      setError(submitError.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form className="upload-form" onSubmit={handleSubmit}>
      <label className="field">
        <span>STL-файл</span>
        <input type="file" accept=".stl" onChange={handleFileChange} />
      </label>

      <label className="field">
        <span>Тип пластика</span>
        <select value={selectedMaterial} onChange={(event) => setSelectedMaterial(event.target.value)}>
          {MATERIAL_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span>Цвет изделия</span>
        <select value={selectedColor} onChange={(event) => setSelectedColor(event.target.value)}>
          {COLOR_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>

      <button className="primary-button" type="submit" disabled={isLoading}>
        {isLoading ? "Считаем..." : "Рассчитать"}
      </button>

      {selectedFile ? <p className="file-name">Выбран файл: {selectedFile.name}</p> : null}

      {error ? <p className="error-text">{error}</p> : null}
    </form>
  );
}

export default UploadForm;
