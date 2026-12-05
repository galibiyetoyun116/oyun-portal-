/*
  OYUN EKLEME:
  1) Oyun sahibinden sitende iframe ile yayınlama izni al.
  2) Sana verilen resmi embed URL'sini aşağıdaki embedUrl alanına yaz.
  3) Oyunun adını, kategorisini ve simgesini düzenle.
  Boş embedUrl olan oyunlar örnek kart olarak görünür, oynatılamaz.
*/
const games = [
  { id: "io-1", title: "IO Oyunu Örneği", category: "IO", icon: "🌐", embedUrl: "" },
  { id: "football-1", title: "Futbol Oyunu Örneği", category: "Futbol", icon: "⚽", embedUrl: "" },
  { id: "racing-1", title: "Yarış Oyunu Örneği", category: "Yarış", icon: "🏎️", embedUrl: "" },
  { id: "battle-1", title: "Savaş Oyunu Örneği", category: "Savaş", icon: "🎯", embedUrl: "" },
  { id: "puzzle-1", title: "Bulmaca Oyunu Örneği", category: "Bulmaca", icon: "🧩", embedUrl: "" },
  { id: "sim-1", title: "Simülasyon Oyunu Örneği", category: "Simülasyon", icon: "🚜", embedUrl: "" }
];

const grid = document.querySelector("#games-grid");
const search = document.querySelector("#search");
const count = document.querySelector("#result-count");
const empty = document.querySelector("#empty-state");
const dialog = document.querySelector("#game-dialog");
const frameWrap = document.querySelector("#game-frame-wrap");
const dialogTitle = document.querySelector("#dialog-title");
let activeCategory = "Tümü";

function renderGames() {
  const term = search.value.trim().toLocaleLowerCase("tr");
  const filtered = games.filter(game =>
    (activeCategory === "Tümü" || game.category === activeCategory) &&
    (game.title.toLocaleLowerCase("tr").includes(term) || game.category.toLocaleLowerCase("tr").includes(term))
  );
  grid.innerHTML = "";
  count.textContent = `${filtered.length} oyun`;
  empty.hidden = filtered.length !== 0;
  filtered.forEach(game => {
    const card = document.createElement("article");
    card.className = "game-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.innerHTML = `<div class="game-cover"><span>${game.icon}</span></div>
      <div class="game-info"><h3></h3><div class="game-meta"><span></span><span class="play-label">OYNA →</span></div></div>`;
    card.querySelector("h3").textContent = game.title;
    card.querySelector(".game-meta span").textContent = game.category;
    card.addEventListener("click", () => openGame(game));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openGame(game); }
    });
    grid.appendChild(card);
  });
}

function openGame(game) {
  dialogTitle.textContent = game.title;
  frameWrap.replaceChildren();
  if (game.embedUrl) {
    const frame = document.createElement("iframe");
    frame.src = game.embedUrl;
    frame.title = game.title;
    frame.allow = "fullscreen; autoplay; gamepad";
    frame.allowFullscreen = true;
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frameWrap.appendChild(frame);
  } else {
    const placeholder = document.createElement("div");
    placeholder.className = "game-placeholder";
    placeholder.innerHTML = `<div class="placeholder-icon">🎮</div><h3>Bu oyun henüz eklenmedi</h3><p>Bu alana, yayınlama izni alınmış oyunun güvenli gömme bağlantısı eklenecek.</p>`;
    frameWrap.appendChild(placeholder);
  }
  dialog.showModal();
}
document.querySelectorAll(".category-chip").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".category-chip.active")?.classList.remove("active");
    button.classList.add("active");
    activeCategory = button.dataset.category;
    renderGames();
  });
});
search.addEventListener("input", renderGames);
document.querySelector("#close-dialog").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener("close", () => frameWrap.replaceChildren());
document.querySelector("#year").textContent = new Date().getFullYear();
renderGames();
