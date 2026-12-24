const words = [
  "sable", "rabbit", "bunny", "leporidae", "english lop", "holland lop", "rex", "angora",
  "fuzzy", "fluffy", "hare", "hopping", "blanc de hotot", "californian", "cashmere", "cinnamon",
  "creme d'argent", "dutch", "opal", "cream", "white", "lilac", "tortoiseshell", "flemish",
  "french", "giant", "harlequin", "chocolate", "himalayan", "jersey wooly", "mini", "new zealand",
  "black", "palomino", "satin", "plush", "velveteen", "binky", "lettuce", "carrot",
];

const text = document.querySelector("#text");
const copy = document.querySelector("#copy");

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

document.querySelector("#generate").onclick = () => {
  text.textContent = shuffle(words).join(" ");
  copy.hidden = false;
};

copy.onclick = async () => {
  await navigator.clipboard.writeText(text.textContent);
  copy.textContent = "copied!";
  setTimeout(() => (copy.textContent = "copy"), 1000);
};

document.querySelector("#dark").onclick = () => {
  document.documentElement.classList.toggle("dark");
};
