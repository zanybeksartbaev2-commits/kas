// Укажите ваш рабочий номер WhatsApp в формате 996XXXXXXXXX
const WHATSAPP_PHONE = "996700000000";

const products = [
  {
    id: 1,
    title: "Ролл-шторы День-Ночь (Зебра) Премиум",
    category: "zebra",
    tag: "Хит продаж",
    price: 1450,
    desc: "Чередование плотных и прозрачных полос позволяет плавно регулировать поток дневного света без поднятия шторы.",
    colors: ["#F8FAFC", "#E2D5C3", "#64748B", "#1E293B"],
    image: "https://images.unsplash.com/photo-1505693314120-0d443867891c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 2,
    title: "Рулонные шторы Блэкаут (100% затемнение)",
    category: "blackout",
    tag: "Для спальни",
    price: 1650,
    desc: "Трехслойная светонепроницаемая ткань с термоотражающим слоем. Идеально для спален, детских и домашних кинотеатров.",
    colors: ["#1E293B", "#334155", "#D6CFC7", "#003B8E"],
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 3,
    title: "Кассетная система UNI-2 (День-Ночь)",
    category: "zebra",
    tag: "Без сверления",
    price: 1750,
    desc: "Короб и направляющие плотно прилегают к створке пластикового окна — полотно не провисает при откидывании на проветривание.",
    colors: ["#FFFFFF", "#E5D3B3", "#94A3B8"],
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 4,
    title: "Классические рулонные шторы «Лён»",
    category: "classic",
    tag: "Эко-текстура",
    price: 1100,
    desc: "Мягкое рассеивание солнечных лучей с натуральной фактурой льняного переплетения. Подходит для кухни и гостиной.",
    colors: ["#F5F5DC", "#D2B48C", "#A8A29E"],
    image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 5,
    title: "Горизонтальные алюминиевые жалюзи 25 мм",
    category: "horizontal",
    tag: "Для офиса и кухни",
    price: 1300,
    desc: "Прочные ламели с влагостойкой эмалью. Не впитывают запахи, не боятся влаги и легко моются.",
    colors: ["#FFFFFF", "#CBD5E1", "#0072BC", "#1E293B"],
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 6,
    title: "Деревянные и бамбуковые жалюзи 50 мм",
    category: "horizontal",
    tag: "Премиум интерьер",
    price: 2400,
    desc: "Натуральный массив дерева или прессованный бамбук с декоративной тесьмой. Статусное решение для кабинетов и коттеджей.",
    colors: ["#8B5A2B", "#D2A679", "#3E2723", "#F5F5F4"],
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 7,
    title: "Вертикальные тканевые жалюзи 89 мм",
    category: "vertical",
    tag: "Для панорамных окон",
    price: 950,
    desc: "Практичный вариант для больших оконных проемов, офисов, учебных центров и медицинских кабинетов.",
    colors: ["#F1F5F9", "#BAE6FD", "#E2E8F0", "#FEF3C7"],
    image: "https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 8,
    title: "Римские шторы на подъемном карнизе",
    category: "roman",
    tag: "Уют и стиль",
    price: 2100,
    desc: "При подъеме ткань складывается ровными горизонтальными складками. Полотно легко снимается для стирки.",
    colors: ["#E7E5E4", "#CBD5E1", "#93C5FD", "#D6D3D1"],
    image: "https://images.unsplash.com/photo-1513519245088-0e12902e5a38?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 9,
    title: "Шторы Плиссе для сложных и мансардных окон",
    category: "roman",
    tag: "Для трапеций и арок",
    price: 2300,
    desc: "Открываются как сверху вниз, так и снизу вверх. Идеальны для первых этажей и нестандартных рам.",
    colors: ["#FFFFFF", "#E2E8F0", "#FDE68A"],
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 10,
    title: "Рулонные шторы Блэкаут «Жаккард»",
    category: "blackout",
    tag: "Рельефный узор",
    price: 1850,
    desc: "Плотная ткань с благородным жаккардовым орнаментом и полной защитой от уличного света.",
    colors: ["#D6CFC7", "#94A3B8", "#1E3A8A"],
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 11,
    title: "Мультифактурные вертикальные жалюзи",
    category: "vertical",
    tag: "Дизайнерские",
    price: 1550,
    desc: "Комбинация пластиковых и тканевых ламелей с золотыми или серебряными вставками в виде ламбрекена.",
    colors: ["#FEF3C7", "#E0F2FE", "#F3F4F6"],
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=700&q=80"
  },
  {
    id: 12,
    title: "Моторизованные ролл-шторы с пультом / Алисой",
    category: "classic",
    tag: "Умный дом",
    price: 3900,
    desc: "Бесшумный электропривод с управлением со смартфона, пульта или голосового помощника.",
    colors: ["#F8FAFC", "#64748B", "#0F172A"],
    image: "https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=700&q=80"
  }
];

const productsGrid = document.getElementById("productsGrid");
const searchInput = document.getElementById("searchInput");
const filterBtns = document.querySelectorAll(".filter-btn");

let activeCategory = "all";

function renderProducts() {
  const query = searchInput.value.trim().toLowerCase();

  const filtered = products.filter((item) => {
    const matchCategory = activeCategory === "all" || item.category === activeCategory;
    const matchSearch =
      item.title.toLowerCase().includes(query) ||
      item.desc.toLowerCase().includes(query);
    return matchCategory && matchSearch;
  });

  if (filtered.length === 0) {
    productsGrid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; color:#64748B; padding: 30px 0;">По вашему запросу ничего не найдено. Попробуйте изменить фильтр.</p>`;
    return;
  }

  productsGrid.innerHTML = filtered
    .map(
      (item) => `
      <article class="product-card">
        <div class="product-img-wrap">
          <img src="${item.image}" alt="${item.title}" loading="lazy">
          <span class="product-tag">${item.tag}</span>
        </div>
        <div class="product-body">
          <h3 class="product-title">${item.title}</h3>
          <p class="product-desc">${item.desc}</p>
          <div class="swatches">
            <span>Оттенки:</span>
            ${item.colors
              .map(
                (color) =>
                  `<i class="swatch-dot" style="background:${color}" title="Цвет ткани"></i>`
              )
              .join("")}
          </div>
          <div class="product-footer">
            <span class="product-price">от ${item.price.toLocaleString("ru-RU")} сом/м²</span>
            <button class="btn-primary" onclick="orderProduct('${item.title}')">Заказать</button>
          </div>
        </div>
      </article>
    `
    )
    .join("");
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCategory = btn.dataset.category;
    renderProducts();
  });
});

searchInput.addEventListener("input", renderProducts);

// Калькулятор
const calcType = document.getElementById("calcType");
const calcWidth = document.getElementById("calcWidth");
const calcHeight = document.getElementById("calcHeight");
const calcCount = document.getElementById("calcCount");
const calcTotal = document.getElementById("calcTotal");

function calculatePrice() {
  const rate = Number(calcType.value) || 0;
  const w = Math.max(30, Number(calcWidth.value) || 0) / 100;
  const h = Math.max(30, Number(calcHeight.value) || 0) / 100;
  const count = Math.max(1, Number(calcCount.value) || 1);

  // Минимальная расчетная площадь 1 створки — 0.8 м²
  const area = Math.max(0.8, w * h);
  const total = Math.round(area * rate * count);

  calcTotal.textContent = `${total.toLocaleString("ru-RU")} сом`;
  return { total, wCm: calcWidth.value, hCm: calcHeight.value, count };
}

[calcType, calcWidth, calcHeight, calcCount].forEach((el) => {
  el.addEventListener("input", calculatePrice);
});

// Модальное окно и WhatsApp
const measureModal = document.getElementById("measureModal");
const clientProductInput = document.getElementById("clientProduct");

function openMeasureModal(productText = "Бесплатный замер с каталогом") {
  clientProductInput.value = productText;
  measureModal.classList.add("open");
}

function closeMeasureModal() {
  measureModal.classList.remove("open");
}

function orderProduct(title) {
  openMeasureModal(`Заказ: ${title}`);
}

function sendCalcToWhatsApp() {
  const selectedName = calcType.options[calcType.selectedIndex].text;
  const { total, wCm, hCm, count } = calculatePrice();
  openMeasureModal(
    `Расчет: ${selectedName} (${wCm}x${hCm} см, ${count} шт.) — ~${total} сом`
  );
}

function submitOrder(event) {
  event.preventDefault();
  const name = document.getElementById("clientName").value.trim();
  const phone = document.getElementById("clientPhone").value.trim();
  const product = clientProductInput.value.trim();

  const text = `Здравствуйте, Kasymov Bishkek!%0AИмя: ${encodeURIComponent(
    name
  )}%0AТелефон: ${encodeURIComponent(phone)}%0AЗапрос: ${encodeURIComponent(product)}`;

  window.open(`https://wa.me/${WHATSAPP_PHONE}?text=${text}`, "_blank");
  closeMeasureModal();
}

// Инициализация при загрузке
renderProducts();
calculatePrice();