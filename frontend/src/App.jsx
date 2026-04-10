import { useEffect, useState } from "react";
import UploadForm from "./components/UploadForm";
import ModelViewer from "./components/ModelViewer";
import ResultCard from "./components/ResultCard";
import phoneHolderImage from "../images/derzhatel_dlya_telefona.jpg";
import nightLightImage from "../images/nochnik.jpg";
import dinosaurToyImage from "../images/toy_rex.jpg";

const NAV_ITEMS = [
  { id: "home", label: "Главная" },
  { id: "custom-order", label: "Индивидуальный заказ" },
  { id: "calculator", label: "Расчет стоимости по готовой модели" },
  { id: "shop", label: "Магазин" }
];

const SHOP_ITEMS = [
  {
    title: "Держатель для телефона",
    description: "Практичная подставка для смартфона на рабочий стол или прикроватную тумбу.",
    price: "от 690 руб",
    image: phoneHolderImage
  },
  {
    title: "Ночник",
    description: "Декоративный светильник с мягким рассеянным светом для комнаты или рабочего места.",
    price: "от 1290 руб",
    image: nightLightImage
  },
  {
    title: "Игрушка динозавра",
    description: "Яркая 3D-печатная фигурка динозавра для подарка, коллекции или детской комнаты.",
    price: "от 950 руб",
    image: dinosaurToyImage
  }
];

const INITIAL_ORDER_FORM = {
  name: "",
  phone: "",
  email: "",
  orderType: "",
  description: "",
  deadline: ""
};

function Header({ currentPage, onNavigate }) {
  return (
    <header className="site-header">
      <div className="brand-block">
        <p className="brand-kicker">3D Production Studio</p>
        <h1>Платформа для 3D-печати изделий и прототипов</h1>
      </div>

      <nav className="main-nav" aria-label="Основное меню">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-link ${currentPage === item.id ? "is-active" : ""}`}
            onClick={() => onNavigate(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </header>
  );
}

function HomePage({ onNavigate }) {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div className="hero-copy">
          <p className="eyebrow">Предприятие цифрового производства</p>
          <h2>Печатаем детали, прототипы и готовые изделия на заказ</h2>
          <p className="subtitle">
            Мы помогаем быстро перейти от идеи к физическому объекту: проверяем модель,
            подбираем технологию печати, выпускаем единичные экземпляры и небольшие серии.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="primary-button"
              onClick={() => onNavigate("custom-order")}
            >
              Оставить индивидуальную заявку
            </button>
            <button
              type="button"
              className="secondary-button"
              onClick={() => onNavigate("calculator")}
            >
              Рассчитать по STL
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <article className="stat-card">
            <strong>PLA-печать</strong>
            <span>Быстрый запуск для макетов, корпусов и учебных моделей</span>
          </article>
          <article className="stat-card">
            <strong>Малые серии</strong>
            <span>Изготавливаем как единичные изделия, так и небольшие партии</span>
          </article>
          <article className="stat-card">
            <strong>Проверка модели</strong>
            <span>Оцениваем габариты, объем и пригодность модели к печати</span>
          </article>
        </div>
      </section>

      <section className="info-grid">
        <article className="info-card">
          <p className="eyebrow">О предприятии</p>
          <h3>Что мы делаем</h3>
          <p>
            Производим функциональные детали, прототипы изделий, элементы декора,
            учебные макеты и сувенирную продукцию. Подходим как для студентов и
            стартапов, так и для малого производства.
          </p>
        </article>

        <article className="info-card">
          <p className="eyebrow">Как работаем</p>
          <h3>Простой путь от идеи до результата</h3>
          <p>
            Клиент отправляет задачу или готовую модель, мы оцениваем исполнение,
            рассчитываем ориентировочную стоимость и согласуем изготовление.
          </p>
        </article>
      </section>
    </div>
  );
}

function CustomOrderPage() {
  const [formData, setFormData] = useState(INITIAL_ORDER_FORM);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
  };

  return (
    <div className="page-stack">
      <section className="section-heading">
        <p className="eyebrow">Индивидуальный заказ</p>
        <h2>Форма заявки на изготовление изделия</h2>
        <p className="subtitle">
          Здесь пользователь может коротко описать задачу, оставить контакты и
          указать желаемый срок. Сложной логики пока нет: это чистая форма для сбора заявки.
        </p>
      </section>

      <section className="content-card">
        <form className="order-form" onSubmit={handleSubmit}>
          <label className="field">
            <span>Имя</span>
            <input
              type="text"
              name="name"
              placeholder="Как к вам обращаться"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span>Телефон</span>
            <input
              type="tel"
              name="phone"
              placeholder="+7 (___) ___-__-__"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
            />
          </label>

          <label className="field">
            <span>Тип заказа</span>
            <select name="orderType" value={formData.orderType} onChange={handleChange} required>
              <option value="">Выберите вариант</option>
              <option value="prototype">Прототип</option>
              <option value="functional-part">Функциональная деталь</option>
              <option value="decor">Декор или сувенир</option>
              <option value="batch">Небольшая серия</option>
            </select>
          </label>

          <label className="field field-wide">
            <span>Описание задачи</span>
            <textarea
              name="description"
              rows="6"
              placeholder="Опишите изделие, его назначение, размеры, цвет, желаемый материал и любые важные детали."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </label>

          <label className="field">
            <span>Желаемый срок</span>
            <input
              type="text"
              name="deadline"
              placeholder="Например: в течение 5 дней"
              value={formData.deadline}
              onChange={handleChange}
            />
          </label>

          <div className="form-actions field-wide">
            <button type="submit" className="primary-button">
              Отправить заявку
            </button>
            {isSubmitted ? (
              <p className="success-text">
                Заявка сохранена как демо-форма. Следующий шаг позже можно связать с email
                или отправкой на backend.
              </p>
            ) : null}
          </div>
        </form>
      </section>
    </div>
  );
}

function CalculatorPage() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [selectedMaterial, setSelectedMaterial] = useState("PLA");
  const [selectedColor, setSelectedColor] = useState("Белый");
  const [result, setResult] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  return (
    <div className="page-stack">
      <section className="section-heading">
        <p className="eyebrow">Расчет стоимости по готовой модели</p>
        <h2>Загрузите STL и получите предварительную оценку</h2>
        <p className="subtitle">
          Для MVP используется PLA и тариф 23 руб/см^3. Сервер считает габариты и объем,
          а сайт показывает 3D-предпросмотр модели рядом с расчетом.
        </p>
      </section>

      <section className="calculator-layout">
        <div className="content-card">
          <UploadForm
            selectedFile={selectedFile}
            setSelectedFile={setSelectedFile}
            selectedMaterial={selectedMaterial}
            setSelectedMaterial={setSelectedMaterial}
            selectedColor={selectedColor}
            setSelectedColor={setSelectedColor}
            setResult={setResult}
            isLoading={isLoading}
            setIsLoading={setIsLoading}
            error={error}
            setError={setError}
          />
          <ResultCard result={result} isLoading={isLoading} error={error} />
        </div>

        <div className="content-card">
          <ModelViewer file={selectedFile} />
        </div>
      </section>
    </div>
  );
}

function ShopPage() {
  return (
    <div className="page-stack">
      <section className="section-heading">
        <p className="eyebrow">Магазин</p>
        <h2>Каталог готовых изделий для заказа</h2>
        <p className="subtitle">
          На этом этапе магазин демонстрационный: карточки показывают типы товаров,
          которые можно продавать как готовые позиции с последующим оформлением заказа.
        </p>
      </section>

      <section className="shop-grid">
        {SHOP_ITEMS.map((item) => (
          <article key={item.title} className="product-card">
            <img className="product-image" src={item.image} alt={item.title} />
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <div className="product-footer">
              <strong>{item.price}</strong>
              <button type="button" className="secondary-button">
                Заказать
              </button>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

function App() {
  const [currentPage, setCurrentPage] = useState(() => {
    const initialHash = window.location.hash.replace("#", "");
    return NAV_ITEMS.some((item) => item.id === initialHash) ? initialHash : "home";
  });

  useEffect(() => {
    window.location.hash = currentPage;
  }, [currentPage]);

  let pageContent;

  if (currentPage === "custom-order") {
    pageContent = <CustomOrderPage />;
  } else if (currentPage === "calculator") {
    pageContent = <CalculatorPage />;
  } else if (currentPage === "shop") {
    pageContent = <ShopPage />;
  } else {
    pageContent = <HomePage onNavigate={setCurrentPage} />;
  }

  return (
    <main className="site-shell">
      <Header currentPage={currentPage} onNavigate={setCurrentPage} />
      {pageContent}
    </main>
  );
}

export default App;
