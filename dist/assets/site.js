const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");
const setMenu = (open) => {
  menu.setAttribute("aria-expanded", String(open));
  nav.classList.toggle("open", open);
};
document.documentElement.classList.add("js");
menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
for (const [id, cls] of [["theme", "night"], ["large", "large-text"]]) {
  const button = document.getElementById(id);
  button.addEventListener("click", () => {
    button.setAttribute("aria-pressed", String(document.documentElement.classList.toggle(cls)));
  });
}
document.getElementById("print").addEventListener("click", () => window.print());
const dialog = document.getElementById("search-dialog");
const input = document.getElementById("search-input");
const results = document.getElementById("results");
const sections = Array.from(nav.querySelectorAll("a"), link => {
  const href = link.getAttribute("href");
  return {href, name:link.textContent.trim(), text:document.querySelector(href).textContent.toLowerCase()};
});
function search() {
  const q = input.value.trim().toLowerCase();
  results.replaceChildren();
  const found = sections.filter(x => !q || x.text.includes(q) || x.name.toLowerCase().includes(q));
  for (const row of found) {
    const li = document.createElement("li"), link = document.createElement("a");
    link.href = row.href; link.textContent = row.name;
    link.addEventListener("click", () => dialog.close());
    li.append(link); results.append(li);
  }
  if (!found.length) {
    const li = document.createElement("li");
    li.textContent = "Ничего не найдено."; results.append(li);
  }
}
input.addEventListener("input", search);
document.getElementById("find").addEventListener("click", () => { search(); dialog.showModal(); input.focus(); });
