function ResultRow({ label, value }) {
  return (
    <div className="result-row">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function ResultCard({ result, isLoading, error }) {
  if (isLoading) {
    return <section className="result-card">Сервер рассчитывает модель...</section>;
  }

  if (error && !result) {
    return (
      <section className="result-card">
        <h2>Результат</h2>
        <p>Пока нет корректного расчета.</p>
      </section>
    );
  }

  if (!result) {
    return (
      <section className="result-card">
        <h2>Результат</h2>
        <p>Загрузи STL, выбери материал и цвет, чтобы увидеть расчет.</p>
      </section>
    );
  }

  const { dimensions_mm: dimensions } = result;

  return (
    <section className="result-card">
      <h2>Результат</h2>
      <ResultRow label="Материал" value={result.material} />
      <ResultRow label="Цвет" value={result.color} />
      <ResultRow
        label="Габариты"
        value={`${dimensions.x} x ${dimensions.y} x ${dimensions.z} мм`}
      />
      <ResultRow label="Объем" value={`${result.volume_cm3} см^3`} />
      <ResultRow label="Стоимость" value={`${result.price_rub} руб`} />
      <ResultRow
        label="Герметичность меша"
        value={result.is_watertight ? "Да" : "Нет"}
      />
      <button type="button" className="primary-button result-action-button">
        Заказать печать
      </button>
    </section>
  );
}

export default ResultCard;
