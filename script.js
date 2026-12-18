const canvas = document.getElementById("qr");
const ctx = canvas.getContext("2d");

ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, 112, 112);
ctx.fillStyle = "#101214";

const modules = [
  "111111100010010111",
  "100000101101101001",
  "101110101011011101",
  "101110100100110101",
  "101110101111001101",
  "100000101001010001",
  "111111101010101111",
  "000000001101001000",
  "101011111100101011",
  "011100101110010101",
  "110111001001111001",
  "001010111011010111",
  "101101001100101101",
  "010010110011010010",
  "111001101101110001",
  "100110010010001111",
  "101101111101010101"
];

function finder(x, y) {
  ctx.fillRect(x, y, 24, 24);
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(x + 4, y + 4, 16, 16);
  ctx.fillStyle = "#101214";
  ctx.fillRect(x + 8, y + 8, 8, 8);
}

finder(6, 6);
finder(82, 6);
finder(6, 82);

let seed = 70565405978373;
for (let y = 0; y < 112; y += 7) {
  for (let x = 0; x < 112; x += 7) {
    const inFinder = (x < 31 && y < 31) || (x > 75 && y < 31) || (x < 31 && y > 75);
    if (inFinder) continue;
    seed = (seed * 48271) % 2147483647;
    if (seed % 3 !== 0) ctx.fillRect(x + 1, y + 1, 5, 5);
  }
}

document.querySelectorAll(".action").forEach((button) => {
  button.addEventListener("click", () => {
    button.blur();
  });
});
