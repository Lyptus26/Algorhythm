const patterns = [
  "R L R L",
  "R R L L",
  "R L L R",
  "R L R R L L",
  "R L L R R L"
];

document.getElementById("generate").addEventListener("click", () => {
  const random = patterns[Math.floor(Math.random() * patterns.length)];
  document.getElementById("pattern").textContent = random;
});