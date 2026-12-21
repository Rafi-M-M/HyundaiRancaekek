const dealerData = {
  name: "Hyundai Rancaekek",
  whatsapp: "62895404955160",
  phoneDisplay: "0895404955160",
  address: "Jl. Bojongloa, Bojongloa, Kec. Rancaekek, Kabupaten Bandung, Jawa Barat 40394",
  hours: "Jam operasional: hubungi sales untuk informasi terbaru.",
  socialLinks: {
    instagram: "",
    facebook: "",
    tiktok: ""
  }
};

const carData = [
  {
    id: "stargazer-cartenz",
    name: "STARGAZER Cartenz",
    category: "mpv",
    categoryLabel: "MPV",
    description: "MPV keluarga dengan pilihan tipe dan konfigurasi yang dapat disesuaikan.",
    image: "https://www.hyundai.com/content/dam/hyundai/id/id/images/find-a-car/pip/stargazer-cartenz/exterior/Front.jpg",
    variants: [
      { name: "Trend MT", price: 242400000 },
      { name: "Trend IVT", price: 257400000 },
      { name: "Style IVT", price: 272200000 },
      { name: "Smart Non HSS IVT", price: 286000000 },
      { name: "Smart HSS IVT", price: 296000000 },
      { name: "Prime Non HSS IVT", price: 309000000 },
      { name: "Prime HSS IVT", price: 319000000 }
    ]
  },
  {
    id: "stargazer-cartenz-x",
    name: "STARGAZER Cartenz X",
    category: "mpv",
    categoryLabel: "MPV",
    description: "MPV bergaya crossover untuk menemani aktivitas dan perjalanan keluarga.",
    image: "https://www.hyundai.com/content/dam/hyundai/id/id/images/find-a-car/pip/stargazer-cartenz-x/highlight/Banner_D_1920X1080.jpg",
    variants: [
      { name: "Style IVT", price: 351000000 },
      { name: "Prime IVT", price: 386000000 }
    ]
  },
  {
    id: "creta",
    name: "CRETA",
    category: "suv",
    categoryLabel: "SUV",
    description: "SUV kompak dengan desain modern dan fitur yang mendukung kenyamanan berkendara.",
    image: "https://www.hyundai.com/content/dam/hyundai/id/id/images/find-a-car/pip/new-creta/banner/1366x768%20Banner%20KV%20Creta.jpg",
    variants: [
      { name: "Active MT", price: 308800000 },
      { name: "Trend MT", price: 341600000 },
      { name: "Trend IVT", price: 362650000 },
      { name: "Style", price: 408350000 },
      { name: "Prime", price: 439500000 },
      { name: "Alpha", price: 456000000 }
    ]
  },
  {
    id: "creta-n-line",
    name: "CRETA N Line",
    category: "suv",
    categoryLabel: "SUV",
    description: "Karakter SUV CRETA dengan sentuhan desain N Line yang lebih sporty.",
    image: "https://www.hyundai.com/content/dam/hyundai/id/id/images/find-a-car/pip/new-creta/exterior/Front-Radiator-Grille-with-N-Line-Emblem-1620x911.png",
    variants: [
      { name: "N Line Non Turbo", price: 474000000 },
      { name: "N Line Turbo", price: 522000000 }
    ]
  },
  {
    id: "santa-fe",
    name: "SANTA FE",
    category: "suv",
    categoryLabel: "SUV",
    description: "SUV premium dengan pilihan mesin gasoline dan hybrid.",
    image: "https://www.hyundai.com/content/dam/hyundai/id/id/images/local/all-new-santa-fe/all-new-santa-fe-t-1366X768.jpg",
    variants: [
      { name: "Gasoline Prime", price: 736800000 },
      { name: "Gasoline Calligraphy", price: 826300000 },
      { name: "HEV Prime", price: 828400000 },
      { name: "HEV Calligraphy", price: 915700000 },
      { name: "HEV Calligraphy XRT", price: 933400000 }
    ]
  },
  {
    id: "palisade",
    name: "PALISADE",
    category: "suv",
    categoryLabel: "SUV",
    description: "SUV premium dengan pilihan tipe dan sistem penggerak sesuai kebutuhan.",
    image: "https://asset.kompas.com/crops/BQ0yvTanO58Z0yk_9gCL5xjQK4g=/343x0:1303x640/1200x800/data/photo/2025/01/08/677d7d84807f9.jpg",
    variants: [
      { name: "Signature", price: 1138000000 },
      { name: "Calligraphy FWD", price: 1325000000 },
      { name: "Calligraphy AWD", price: 1412000000 }
    ]
  },
  {
    id: "ioniq-5",
    name: "IONIQ 5",
    category: "ev",
    categoryLabel: "Electric Vehicle",
    description: "Kendaraan listrik dengan kabin lapang dan teknologi pengisian daya modern.",
    image: "https://www.hyundai.com/content/dam/hyundai/id/id/images/local/ioniq5/id/hightlight/ioniq5-banner-t-1366X768.jpg",
    variants: [
      { name: "Signature Long Range", price: 926100000 }
    ]
  }
];

const financePrograms = [
  { id: "pause", name: "Cuti Cicilan 1 Tahun", type: "pause" },
  { id: "staged", name: "Cash Bertahap - 2 Tahun", type: "staged" },
  { id: "low-interest", name: "Bunga Ringan (Low Interest) - ADDM", type: "monthly" },
  { id: "balloon", name: "Cicilan Ringan (Balloon) - ADDM", type: "balloon" },
  { id: "low-down-payment", name: "DP Ringan - ADDB", type: "monthly" }
];

// Offer rows are [tenor in months, TDP, installment/payment, settlement], in rupiah.
const financeOfferData = [
  {
    id: "neira-essential", unit: "Neira", model: "Essential", price: 388600000,
    offers: {
      pause: [[12, 197300000, null, 221993000]],
      staged: [[24, 197300000, 122522000, 122522000]],
      "low-interest": [[11, 107234000, 27514000], [23, 95424000, 14704000], [35, 90679000, 9959000], [47, 88892000, 8172000], [59, 87659000, 6939000]],
      balloon: [[35, 132490000, 4955000, 194300000], [47, 138155000, 4782000, 174870000], [59, 143500000, 4693000, 155440000]],
      "low-down-payment": [[48, 59675000, 9451000], [60, 60815000, 8202000]]
    }
  },
  {
    id: "neira-style", unit: "Neira", model: "Style", price: 408600000,
    offers: {
      pause: [[12, 207300000, null, 229814000]],
      staged: [[24, 207300000, 126754000, 126754000]],
      "low-interest": [[11, 112345000, 28625000], [23, 100021000, 15301000], [35, 95083000, 10363000], [47, 93224000, 8504000], [59, 91940000, 7220000]],
      balloon: [[35, 139531000, 5210000, 204300000], [47, 141478000, 5028000, 183870000], [59, 147088000, 4934000, 163440000]],
      "low-down-payment": [[48, 59959000, 9937000], [60, 60148000, 8624000]]
    }
  },
  {
    id: "neira-prime", unit: "Neira", model: "Prime", price: 448600000,
    offers: {
      pause: [[12, 227300000, null, 252294000]],
      staged: [[24, 227300000, 139142000, 139142000]],
      "low-interest": [[11, 123146000, 31426000], [23, 109517000, 16797000], [35, 104096000, 11376000], [47, 102055000, 9335000], [59, 100645000, 7925000]],
      balloon: [[35, 148452000, 5720000, 224300000], [47, 154965000, 5521000, 201870000], [59, 161106000, 5417000, 179440000]],
      "low-down-payment": [[48, 64367000, 10910000], [60, 65655000, 9468000]]
    }
  },
  {
    id: "stargazer-cartenz-x-prime", unit: "STARGAZER Cartenz X", model: "Prime Package IVT", price: 386000000,
    offers: {
      pause: [[12, 196000000, null, 220509000]],
      staged: [[24, 196000000, 121704000, 121704000]],
      "low-interest": [[11, 106530000, 27330000], [23, 94805000, 14605000], [35, 90092000, 9892000], [47, 88317000, 8117000], [59, 87092000, 6892000]],
      balloon: [[35, 131627000, 4922000, 193000000], [47, 137256000, 4750000, 173700000], [59, 142565000, 4661000, 154400000]],
      "low-down-payment": [[48, 59301000, 9388000], [60, 60434000, 8147000]]
    }
  },
  {
    id: "stargazer-cartenz-trend-ivt", unit: "STARGAZER Cartenz", model: "Trend IVT", price: 257400000,
    offers: {
      pause: [[12, 131700000, null, 147104000]],
      staged: [[24, 131700000, 81226000, 81226000]],
      "low-interest": [[11, 71710000, 18230000], [23, 64235000, 9745000], [35, 61086000, 6606000], [47, 59904000, 5424000], [59, 59089000, 4609000]],
      balloon: [[35, 89707000, 3282000, 128700000], [47, 94223000, 3168000, 115830000], [59, 98476000, 3108000, 102960000]],
      "low-down-payment": [[48, 41007000, 6260000], [60, 41924000, 5433000]]
    }
  },
  {
    id: "stargazer-cartenz-trend-mt", unit: "STARGAZER Cartenz", model: "Trend MT", price: 242400000,
    offers: {
      pause: [[12, 124200000, null, 138542000]],
      staged: [[24, 124200000, 76504000, 76504000]],
      "low-interest": [[11, 67649000, 17169000], [23, 60658000, 9178000], [35, 57702000, 6222000], [47, 56589000, 5109000], [59, 55822000, 4342000]],
      balloon: [[35, 84686000, 3091000, 121200000], [47, 88949000, 2981000, 109080000], [59, 92964000, 2927000, 96960000]],
      "low-down-payment": [[48, 38835000, 5895000], [60, 39708000, 5116000]]
    }
  },
  {
    id: "stargazer-cartenz-smart-non-hss", unit: "STARGAZER Cartenz", model: "Smart Non HSS IVT", price: 286000000,
    offers: {
      pause: [[12, 146000000, null, 163429000]],
      staged: [[24, 146000000, 90228000, 90228000]],
      "low-interest": [[11, 79454000, 20254000], [23, 71026000, 10826000], [35, 67534000, 7334000], [47, 66219000, 6019000], [59, 65314000, 5114000]],
      balloon: [[35, 98444000, 3647000, 143000000], [47, 102662000, 3520000, 128700000], [59, 107367000, 3454000, 114400000]],
      "low-down-payment": [[48, 44902000, 6956000], [60, 45900000, 6036000]]
    }
  },
  {
    id: "stargazer-cartenz-prime-hss", unit: "STARGAZER Cartenz", model: "Prime HSS IVT", price: 319000000,
    offers: {
      pause: [[12, 162500000, null, 182266000]],
      staged: [[24, 162500000, 100615000, 100615000]],
      "low-interest": [[11, 88389000, 22589000], [23, 78673000, 12073000], [35, 74978000, 8178000], [47, 73512000, 6712000], [59, 72499000, 5699000]],
      balloon: [[35, 109395000, 4068000, 159500000], [47, 114078000, 3926000, 143550000], [59, 118497000, 3852000, 127600000]],
      "low-down-payment": [[48, 49653000, 7758000], [60, 50621000, 6733000]]
    }
  },
  {
    id: "creta-fl-prime", unit: "CRETA", model: "FL Prime 1.5 IVT 1 Tone", price: 439500000,
    offers: {
      pause: [[12, 222750000, null, 247179000]],
      staged: [[24, 222750000, 136324000, 136324000]],
      "low-interest": [[11, 120689000, 30789000], [23, 107356000, 16456000], [35, 102046000, 11146000], [47, 100046000, 9146000], [59, 98665000, 7765000]],
      balloon: [[35, 145513000, 5604000, 219750000], [47, 151897000, 5409000, 197775000], [59, 157917000, 5307000, 175800000]],
      "low-down-payment": [[48, 63137000, 10689000], [60, 64402000, 9276000]]
    }
  },
  {
    id: "creta-fl-n-line", unit: "CRETA", model: "FL N-Line", price: 474000000,
    offers: {
      pause: [[12, 240000000, null, 266568000]],
      staged: [[24, 240000000, 144974000, 144974000]],
      "low-interest": [[11, 130004000, 33204000], [23, 115390000, 17590000], [35, 109713000, 11913000], [47, 107576000, 9775000], [59, 106100000, 8300000]],
      balloon: [[35, 153112000, 6044000, 237000000], [47, 159982000, 5833000, 213300000], [59, 166462000, 5724000, 189600000]],
      "low-down-payment": [[48, 64255000, 11528000], [60, 65606000, 10004000]]
    }
  },
  {
    id: "santa-fe-hev-calligraphy", unit: "SANTA FE", model: "HEV Calligraphy", price: 915700000,
    offers: {
      pause: [[12, 460850000, null, 513430000]],
      staged: [[24, 460850000, 279087000, 279087000]],
      "low-interest": [[11, 249155000, 64015000], [23, 220045000, 33905000], [35, 209072000, 22932000], [47, 204933000, 18793000], [59, 202076000, 15936000]],
      balloon: [[35, 285073000, 11675000, 457850000], [47, 292538000, 11268000, 412065000], [59, 299649000, 11057000, 366280000]],
      "low-down-payment": [[48, 117565000, 22269000], [60, 119233000, 19326000]]
    }
  },
  {
    id: "palisade-hev-calligraphy", unit: "PALISADE", model: "HEV Calligraphy", price: 1322000000,
    offers: {
      pause: [[12, 664000000, null, 741161000]],
      staged: [[24, 664000000, 401860000, 401860000]],
      "low-interest": [[11, 358812000, 92412000], [23, 316258000, 48858000], [35, 300435000, 33035000], [47, 294458000, 27058000], [59, 290335000, 22935000]],
      balloon: [[35, 406817000, 16856000, 661000000], [47, 416126000, 16268000, 594900000], [59, 425023000, 15963000, 528800000]],
      "low-down-payment": [[48, 165434000, 32150000], [60, 167333000, 27900000]]
    }
  }
];

const promoData = [
  { title: "Diskon spesial", icon: "bi-tag", description: "Tanyakan program diskon yang sedang berlaku untuk model pilihan Anda." },
  { title: "DP ringan", icon: "bi-wallet2", description: "Minta simulasi uang muka berdasarkan skema pembiayaan yang tersedia." },
  { title: "Cicilan ringan", icon: "bi-credit-card", description: "Diskusikan pilihan tenor dan angsuran dengan sales atau leasing." },
  { title: "Cash bertahap", icon: "bi-arrow-left-right", description: "Konfirmasikan apakah tersedia skema pembayaran bertahap." },
  { title: "Promo akhir tahun", icon: "bi-stars", description: "Hubungi sales untuk mengetahui program akhir tahun yang aktif." }
];

const formatRupiah = (amount) => new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0
}).format(amount);

const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  "\"": "&quot;",
  "'": "&#39;"
}[character]));

const carById = new Map(carData.map((car) => [car.id, car]));
const catalog = document.querySelector("#carCatalog");
const filterButtons = document.querySelectorAll("[data-filter]");
const catalogCount = document.querySelector("#catalogCount");

function getStartingPrice(car) {
  return Math.min(...car.variants.map((variant) => variant.price));
}

function renderCatalog() {
  catalog.innerHTML = carData.map((car) => `
    <div class="col catalog-item" data-category="${car.category}">
      <article class="card buy-car-card">
        <div class="buy-car-image-wrap">
          <span class="category-tag">${escapeHtml(car.categoryLabel)}</span>
          <img class="buy-car-image" src="${escapeHtml(car.image)}" alt="Hyundai ${escapeHtml(car.name)}"
            loading="lazy" decoding="async">
        </div>
        <div class="card-body">
          <h3>${escapeHtml(car.name)}</h3>
          <p class="card-copy">${escapeHtml(car.description)}</p>
          <p class="car-price"><span>Harga OTR mulai dari</span><strong>${formatRupiah(getStartingPrice(car))}</strong></p>
          <div class="car-card-actions">
            <button type="button" class="btn btn-car-details rounded-pill" data-car-details="${car.id}"
              data-bs-toggle="modal" data-bs-target="#carDetailsModal">Lihat Detail</button>
            <a class="btn btn-buy-primary rounded-pill" data-whatsapp-link
              data-whatsapp-message="${escapeHtml(`Halo Hyundai Rancaekek, saya ingin bertanya tentang ${car.name}.`)}"
              href="https://wa.me/${dealerData.whatsapp}">Tanya Sales</a>
          </div>
        </div>
      </article>
    </div>
  `).join("");

  catalog.querySelectorAll(".buy-car-image").forEach((image) => {
    image.addEventListener("error", () => {
      image.hidden = true;
      image.parentElement.classList.add("image-unavailable");
      const fallback = document.createElement("span");
      fallback.className = "image-fallback";
      fallback.innerHTML = '<i class="bi bi-car-front-fill" aria-hidden="true"></i>';
      image.parentElement.append(fallback);
    }, { once: true });
  });
  updateWhatsAppLinks();
  updateCatalogCount();
}

function updateCatalogCount() {
  const visibleCount = catalog.querySelectorAll(".catalog-item:not(.d-none)").length;
  catalogCount.textContent = `${visibleCount} model tersedia`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("is-active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    catalog.querySelectorAll(".catalog-item").forEach((item) => {
      item.classList.toggle("d-none", filter !== "all" && item.dataset.category !== filter);
    });
    updateCatalogCount();
  });
});

function fillCarSelect(select, includePlaceholder = true) {
  const placeholder = includePlaceholder ? '<option value="">Pilih kendaraan</option>' : "";
  select.innerHTML = placeholder + carData.map((car) =>
    `<option value="${car.id}">${escapeHtml(car.name)}</option>`
  ).join("");
}

function renderPromos() {
  document.querySelector("#promoGrid").innerHTML = promoData.map((promo) => `
    <div class="col">
      <article class="promo-card">
        <span class="promo-icon"><i class="bi ${escapeHtml(promo.icon)}" aria-hidden="true"></i></span>
        <div><h3>${escapeHtml(promo.title)}</h3><p>${escapeHtml(promo.description)}</p>
          <span class="promo-status">Konfirmasi ketersediaan</span>
        </div>
      </article>
    </div>
  `).join("");
}

function showCarDetails(carId) {
  const car = carById.get(carId);
  if (!car) return;
  document.querySelector("#detailsCategory").textContent = car.categoryLabel;
  document.querySelector("#carDetailsTitle").textContent = car.name;
  document.querySelector("#detailsDescription").textContent = car.description;
  document.querySelector("#detailsVariants").innerHTML = car.variants.map((variant) => `
    <div class="details-variant"><span>${escapeHtml(variant.name)}</span><strong>${formatRupiah(variant.price)}</strong></div>
  `).join("");
  const whatsappLink = document.querySelector("#detailsWhatsapp");
  whatsappLink.dataset.whatsappMessage = `Halo Hyundai Rancaekek, saya ingin bertanya tentang ${car.name}.`;
  updateWhatsAppLinks();
}

catalog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-car-details]");
  if (button) showCarDetails(button.dataset.carDetails);
});

function updateWhatsAppLinks() {
  document.querySelectorAll("[data-whatsapp-link]").forEach((link) => {
    const message = link.dataset.whatsappMessage;
    link.href = `https://wa.me/${dealerData.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}

function setupSimulation() {
  const unitSelect = document.querySelector("#simulationUnit");
  const modelSelect = document.querySelector("#simulationModel");
  const priceInput = document.querySelector("#simulationPrice");
  const discountInput = document.querySelector("#simulationDiscount");
  const schemeSelect = document.querySelector("#simulationScheme");
  const loanTermSelect = document.querySelector("#loanTerm");
  const resultBaseDownPayment = document.querySelector("#resultBaseDownPayment");
  const resultDiscount = document.querySelector("#resultDiscount");
  const resultDownPayment = document.querySelector("#resultDownPayment");
  const resultInstallment = document.querySelector("#resultInstallment");
  const resultSettlement = document.querySelector("#resultSettlement");
  const resultTotal = document.querySelector("#resultTotal");
  const resultDownPaymentLabel = document.querySelector("#resultDownPaymentLabel");
  const resultInstallmentLabel = document.querySelector("#resultInstallmentLabel");
  const resultSettlementLabel = document.querySelector("#resultSettlementLabel");
  const status = document.querySelector("#simulationStatus");
  const offerById = new Map(financeOfferData.map((offer) => [offer.id, offer]));
  const programById = new Map(financePrograms.map((program) => [program.id, program]));

  function resetResults() {
    resultBaseDownPayment.textContent = "-";
    resultDiscount.textContent = "-";
    resultDownPayment.textContent = "-";
    resultInstallment.textContent = "-";
    resultSettlement.textContent = "-";
    resultTotal.textContent = "-";
  }

  function setStatus(message, isError = false) {
    status.textContent = message;
    status.classList.toggle("is-error", isError);
  }

  function updateSchemes() {
    const offer = offerById.get(modelSelect.value);
    schemeSelect.innerHTML = '<option value="">Pilih skema pembayaran</option>';
    loanTermSelect.innerHTML = '<option value="">Pilih skema pembayaran terlebih dahulu</option>';
    loanTermSelect.disabled = true;
    schemeSelect.disabled = !offer;

    if (!offer) return;

    financePrograms.forEach((program) => {
      if (offer.offers[program.id]?.length) {
        schemeSelect.insertAdjacentHTML("beforeend",
          `<option value="${program.id}">${escapeHtml(program.name)}</option>`);
      }
    });
  }

  function updateModels() {
    const offers = financeOfferData.filter((offer) => offer.unit === unitSelect.value);
    modelSelect.innerHTML = '<option value="">Pilih model</option>' +
      offers.map((offer) =>
        `<option value="${offer.id}">${escapeHtml(offer.model)}</option>`
      ).join("");
    modelSelect.disabled = offers.length === 0;
  }

  function updateTerms() {
    const offer = offerById.get(modelSelect.value);
    const program = programById.get(schemeSelect.value);
    const entries = offer?.offers[schemeSelect.value] || [];
    loanTermSelect.innerHTML = '<option value="">Pilih tenor</option>';
    loanTermSelect.disabled = !program || entries.length === 0;

    entries.forEach(([term]) => {
      loanTermSelect.insertAdjacentHTML("beforeend",
        `<option value="${term}">${term} bulan</option>`);
    });
  }

  function calculate() {
    const offer = offerById.get(modelSelect.value);
    const program = programById.get(schemeSelect.value);
    const entry = offer?.offers[schemeSelect.value]
      ?.find(([term]) => term === Number(loanTermSelect.value));

    resetResults();
    resultDownPaymentLabel.textContent = "TDP setelah diskon";
    resultInstallmentLabel.textContent = "Cicilan";
    resultSettlementLabel.textContent = "Pelunasan";
    priceInput.value = offer ? formatRupiah(offer.price) : "";

    if (!offer) {
      setStatus("Pilih nama unit dan model untuk melihat skema yang tersedia.");
      return;
    }
    if (!program) {
      setStatus("Pilih skema pembayaran untuk melihat tenor yang tersedia.");
      return;
    }
    if (!entry) {
      setStatus("Pilih tenor sesuai tabel Hyundai Finance.");
      return;
    }

    const [term, downPayment, installment, settlement] = entry;
    const discount = discountInput.value === "" ? 0 : Number(discountInput.value);
    discountInput.max = String(downPayment);
    if (!Number.isFinite(discount) || discount < 0 || discount > downPayment) {
      setStatus("Diskon harus antara Rp 0 dan nilai TDP.", true);
      return;
    }

    const discountedDownPayment = downPayment - discount;
    resultBaseDownPayment.textContent = formatRupiah(downPayment);
    resultDiscount.textContent = discount > 0 ? `- ${formatRupiah(discount)}` : formatRupiah(0);
    resultDownPaymentLabel.textContent = "TDP setelah diskon";
    resultDownPayment.textContent = formatRupiah(discountedDownPayment);
    resultSettlement.textContent = settlement ? formatRupiah(settlement) : "Tidak ada";

    let total = discountedDownPayment;
    if (program.type === "pause") {
      resultInstallmentLabel.textContent = "Cicilan bulanan";
      resultInstallment.textContent = "Tidak ada";
      resultSettlementLabel.textContent = "Pelunasan akhir";
      total += settlement || 0;
      setStatus("Cuti cicilan 1 tahun. Ikuti nilai TDP dan pelunasan pada tabel.");
    } else if (program.type === "staged") {
      resultInstallmentLabel.textContent = "Pembayaran tahap tahun pertama";
      resultInstallment.textContent = formatRupiah(installment);
      resultSettlementLabel.textContent = "Pelunasan tahun kedua";
      total += installment + (settlement || 0);
      setStatus("Cash bertahap mengikuti nilai TDP, Cicilan, dan Pelunasan pada tabel.");
    } else {
      resultInstallmentLabel.textContent = `Cicilan per bulan · ${program.id === "low-down-payment" ? "ADDB" : "ADDM"}`;
      resultInstallment.textContent = formatRupiah(installment);
      if (program.type === "balloon") {
        resultSettlementLabel.textContent = "Pelunasan balloon";
        total += installment * term + (settlement || 0);
        setStatus("Cicilan Ringan (Balloon) menggunakan data tenor dan pelunasan yang tercantum.");
      } else {
        resultSettlementLabel.textContent = "Pelunasan akhir";
        total += installment * term;
        setStatus(program.id === "low-down-payment"
          ? "DP Ringan ADDB: cicilan dibayar di belakang sesuai tabel."
          : "Bunga Ringan ADDM: angsuran dibayar di muka sesuai tabel.");
      }
    }

    resultTotal.textContent = formatRupiah(total);
  }

  const units = [...new Set(financeOfferData.map((offer) => offer.unit))];
  unitSelect.innerHTML = '<option value="">Pilih nama unit</option>' +
    units.map((unit) => `<option value="${escapeHtml(unit)}">${escapeHtml(unit)}</option>`).join("");

  unitSelect.addEventListener("change", () => {
    updateModels();
    updateSchemes();
    calculate();
  });
  modelSelect.addEventListener("change", () => {
    updateSchemes();
    calculate();
  });
  schemeSelect.addEventListener("change", () => {
    updateTerms();
    calculate();
  });
  loanTermSelect.addEventListener("change", calculate);
  discountInput.addEventListener("input", calculate);
  calculate();
}

function submitToWhatsApp(form, messageBuilder) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const message = messageBuilder(new FormData(form));
    window.location.assign(`https://wa.me/${dealerData.whatsapp}?text=${encodeURIComponent(message)}`);
  });
}

function setupForms() {
  const purchaseCarSelect = document.querySelector("#buyerCar");
  const purchaseVariantSelect = document.querySelector("#buyerVariant");
  fillCarSelect(purchaseCarSelect);
  fillCarSelect(document.querySelector("#testCar"));

  purchaseCarSelect.addEventListener("change", () => {
    const car = carById.get(purchaseCarSelect.value);
    purchaseVariantSelect.innerHTML = '<option value="">Pilih tipe kendaraan</option>' +
      (car?.variants.map((variant) =>
        `<option value="${escapeHtml(variant.name)}">${escapeHtml(variant.name)}</option>`
      ).join("") || "");
    purchaseVariantSelect.disabled = !car;
  });

  submitToWhatsApp(document.querySelector("#purchaseForm"), (formData) => [
    "Halo Hyundai Rancaekek, saya ingin mengajukan permintaan pembelian mobil.",
    `Nama: ${formData.get("name")}`,
    `Nomor WhatsApp: ${formData.get("phone")}`,
    `Mobil: ${carById.get(formData.get("car"))?.name || formData.get("car")}`,
    `Tipe: ${formData.get("variant")}`,
    `Warna: ${formData.get("color") || "Belum ditentukan"}`,
    `Pembayaran: ${formData.get("payment")}`,
    `Kota domisili: ${formData.get("city")}`,
    `Catatan: ${formData.get("notes") || "-"}`
  ].join("\n"));

  submitToWhatsApp(document.querySelector("#testDriveForm"), (formData) => [
    "Halo Hyundai Rancaekek, saya ingin mengajukan booking test drive.",
    `Nama: ${formData.get("name")}`,
    `Nomor WhatsApp: ${formData.get("phone")}`,
    `Mobil: ${carById.get(formData.get("car"))?.name || formData.get("car")}`,
    `Tanggal: ${formData.get("date")}`,
    `Lokasi: ${formData.get("location")}`
  ].join("\n"));

  const dateInput = document.querySelector("#testDate");
  const localToday = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;
}

function renderDealerDetails() {
  const socialContainer = document.querySelector("#socialLinks");
  const socialNames = { instagram: "Instagram", facebook: "Facebook", tiktok: "TikTok" };
  const configuredSocialLinks = Object.entries(dealerData.socialLinks)
    .filter(([, url]) => url)
    .map(([network, url]) => `<a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${socialNames[network]}</a>`);
  socialContainer.innerHTML = configuredSocialLinks.length
    ? configuredSocialLinks.join("")
    : "<span>Instagram</span><span>Facebook</span><span>TikTok</span>";
  document.querySelector("#dealerAddress").textContent = dealerData.address;
  document.querySelector("#dealerHours").textContent = dealerData.hours;
  document.querySelector("#dealerPhone").textContent = dealerData.phoneDisplay;
  document.querySelector("#footerAddress").textContent = dealerData.address;
  document.querySelector("#footerPhone").textContent = dealerData.phoneDisplay;
  document.querySelector("#copyrightYear").textContent = new Date().getFullYear();
}

renderCatalog();
renderPromos();
setupSimulation();
setupForms();
renderDealerDetails();
updateWhatsAppLinks();
