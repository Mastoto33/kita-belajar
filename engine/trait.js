/* Kita Belajar — décors au trait des scènes (Mon voyage, prologue, transitions, Carnet).
   Un seul style : trait d'encre, aplats blanc cassé, un accent rouge (indonésien) ou bleu (français). Ni dégradé ni image.
   KBTRAIT({ fr, theme, hero, ami, sign }) : hero et ami sont les SVG des personnages du jeu (heroFig).
   Thèmes : depart (la veille, un message), airport, road, station, home, warung, cafe, librairie, avatar (le héros et sa valise). */
(function (g) {
"use strict";
const INK = "#302d29", SKY = "#fcf8ef", PALE = "#eae2d4";
const rep = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const at = (x, y, d, s) => '<g transform="translate(' + x + " " + y + ")" + (s ? " scale(" + s + ")" : "") + '">' + d + "</g>";
const path = (d, fill, stroke, w) => '<path d="' + d + '" stroke="' + (stroke || INK) + '" stroke-width="' + (w || 1.65) + '" fill="' + (fill || "none") + '"/>';
const rect = (x, y, w, h, fill, stroke, r) => '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r || 0) + '" fill="' + (fill || SKY) + '" stroke="' + (stroke || "none") + '" stroke-width="1.6"/>';
const dot = (x, y, r, fill, stroke) => '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + (fill || "none") + '" stroke="' + (stroke || "none") + '" stroke-width="1.6"/>';
const shadow = (x, y, r) => '<ellipse cx="' + x + '" cy="' + y + '" rx="' + r + '" ry="4" fill="#ddd4c4"/>';
const portrait = (svg, x, y, h) => (svg ? at(x, y, svg.slice(svg.indexOf(">") + 1, -6), h / 62) : "");
const CLOUD = path("M0 0h62M8 0a10 10 0 0 1 11 -8c3 -17 26 -18 29 1a8 8 0 0 1 8 7M-9 5h24", "none", "#948f84", 1.25);
const BIRDS = path("M0 20q5 -1 9 4q2 -6 9 -6M22 0q5 0 8 4q2 -5 7 -6");
g.KBTRAIT = function (o) {
  const fr = !!o.fr, th = o.theme || "home", RED = fr ? "#304f98" : "#b23930", WARM = fr ? "#dce4ef" : "#f6d9cd", SUN = fr ? "#edb75c" : "#e97c54";
  const monas = path("M-29 0h58l-5 -7h-48z", SKY) + path("M-12 -7v-14h24v14M-17 -21L-24 -29H24L17 -21Z", SKY) + path("M-6 -29L-3 -114h6l3 85Z", SKY) + path("M-7 -114H7V-118H-7Z", INK) + path("M-4 -119c-6 -7 2 -13 1 -21 3 2 6 6 6 10l3 -4q5 11 -3 15z", RED, RED, 1);
  const tower = path("M-42 0C-12 -46 -10 -78 -3 -139H3C10 -78 12 -46 42 0H25Q0 -48 -25 0Z", SKY) + path("M0 -139v-15M-13 -76h26v5h-26zM-25 -37h50v6h-50zM-9 -42L7 -52M9 -42L-7 -52M-15 -28L-7 -33M-25 -11L-22 -26M25 -11L22 -26");
  const palm = path("M-4 0Q15 -76 -6 -133Q23 -78 4 0Z", SKY) + path("M-6 -131Q-41 -151 -65 -121Q-40 -132 -6 -131Q-33 -134 -39 -88Q-24 -116 -6 -131Q-7 -110 9 -96Q9 -118 -6 -131Q27 -137 50 -104Q42 -137 -6 -131Q12 -152 41 -152Q19 -166 -6 -131Q-5 -159 -28 -171Q-15 -154 -6 -131Q-26 -164 -55 -148Q-26 -147 -6 -131Z", INK);
  const lamp = path("M-5 0v-12h3v-96h4v96h3V0M-6 -108h12l4 -22h-20zM-12 -130L0 -141L12 -130ZM0 -141v-6", SKY);
  const land = fr ? tower : monas, tree = fr ? lamp : palm;
  const city = fr ? path("M42 195V174h49V154H123V165H151V139H170V169H196V179H255V142H276V138H293V154H355V164H418V146H449V167H496V145H560V195Z", PALE, "none")
    : path("M24 195V181h39v-23h19v10h25v-40h28v29h20v-54h18v10h8v46h18v-29h29v28h46v-11h25v-19h18v21h20V116h28v49h36v-28h29v-29h20v35h25v17h58v35Z", PALE, "none");
  const bag = path("M-6 -34v-15h14v15") + rect(-14, -35, 31, 34, RED, INK, 5) + path("M-4 -34v33M8 -34v33", "none", SKY, 1.5) + dot(-8, 1, 2.4, INK) + dot(11, 1, 2.4, INK);
  const sun = dot(158, 84, 34, SUN), sky = at(80, 70, CLOUD, .72) + at(262, 44, CLOUD, .8) + at(210, 38, BIRDS, .8), floor = path("M0 200H600M30 212h96M490 212h90M116 224h22M315 220h47");
  const two = (x1, x2) => shadow(x1 + 47, 213, 44) + portrait(o.hero, x1, 66, 146) + (o.ami ? shadow(x2 + 45, 213, 40) + portrait(o.ami, x2, 70, 142) : "");
  let d;
  if (th === "avatar" || th === "depart") {
    const env = at(430, 152, path("M-52 -34h104v70H-52Z", SKY) + path("M-52 -34L0 8 52 -34M-52 36l38 -40M52 36L14 -4") + dot(44, -34, 8, RED));
    d = sun + sky + at(0, 5, city, 1) + path("M0 200H600M30 212h96M490 212h90") + at(82, 200, th === "depart" ? (fr ? palm : lamp) : tree, .74) +
      shadow(268, 213, 60) + portrait(o.hero, 214, 48, 166) + at(190, 206, bag) + (th === "depart" ? env : at(430, 200, land, 1));
  } else if (th === "airport") {
    const plane = path("M0 28H33L5 4H18L60 28H86L98 19H104L101 33Q99 38 83 38H7Q-12 36 0 28Z", SKY);
    d = sun + rect(20, 24, 560, 112, "none", INK, 3) + rep(5, i => path("M" + (113 + i * 93) + " 24v112")) + at(330, 48, '<g transform="rotate(-12 50 26)">' + plane + "</g>", 1) + at(70, 90, CLOUD, .8) +
      path("M20 136H580", "none", INK, 2) + floor + at(96, 208, bag, 1.1) + rect(436, 146, 6, 54, SKY, INK) + rect(410, 146, 58, 22, RED, INK, 3) + path("M424 157h26M443 151l7 6-7 6", "none", SKY, 2) + two(130, 262);
  } else if (th === "road") {
    const car = path("M-92 0V-24Q-90 -34 -74 -36L-46 -62H30L58 -36Q84 -34 88 -22V0Z", RED) + path("M-38 -54H-8V-36H-60ZM2 -54H26L46 -36H2Z", SKY) + dot(-52, 2, 14, SKY, INK) + dot(-52, 2, 4, INK) + dot(50, 2, 14, SKY, INK) + dot(50, 2, 4, INK);
    d = sun + sky + at(0, 5, city) + at(500, 200, land, .95) + floor + path("M0 218h60M100 218h60M200 218h60M300 218h60M400 218h60M500 218h60", "none", INK, 2) + at(84, 200, tree, .7) +
      portrait(o.hero, 176, 58, 146) + (o.ami ? portrait(o.ami, 262, 62, 140) : "") + at(400, 202, car, .9);
  } else if (th === "station") {
    const win = rep(4, i => rect(334 + i * 62, 92, 46, 34, SKY, INK, 3));
    d = sun + path("M0 40H600L570 24H30Z", SKY) + rep(7, i => path("M" + (60 + i * 80) + " 40v-16")) + path("M96 40V200M104 40V200") +
      rect(300, 70, 330, 112, RED, INK, 12) + win + path("M300 142H600", "none", SKY, 3) + dot(350, 184, 9, INK) + dot(420, 184, 9, INK) + dot(530, 184, 9, INK) + path("M280 194H600") + floor +
      dot(100, 78, 17, SKY, INK) + path("M100 78v-10M100 78l7 5") + two(130, 216);
  } else if (th === "warung" || th === "cafe" || th === "librairie") {
    const mug = path("M-11 -16H9l-2 15h-16ZM9 -13C22 -17 19 -3 8 -5M-15 0H14", SKY) + path("M-6 -24q4 -3 0 -7M1 -22q4 -3 0 -8", "none", INK, 1.3);
    const books = rep(8, i => rect(i * 10, -[23, 29, 25, 31][i % 4], 9, [23, 29, 25, 31][i % 4], i === 3 || i === 6 ? RED : SKY, INK, 1));
    const sign = String(o.sign || "").slice(0, 18).replace(/[<>&"]/g, "");
    d = sun + sky + at(0, 5, city) + (fr ? "" : at(52, 200, palm, .62)) + floor +
      rect(305, 46, 242, 142, SKY, INK) + rect(311, 53, 230, 60, WARM, INK) + (th === "librairie" ? at(318, 111, books) + at(452, 111, books) : rep(6, i => at(i < 3 ? 327 + i * 20 : 475 + (i - 3) * 20, 112, path("M-6 0v-18l4 -5v-8h5v8l4 5V0Z", i % 3 === 0 ? RED : SKY)))) +
      portrait(o.ami, 380, 58, 141) + rect(295, 146, 262, 54, WARM, INK) + rep(15, i => path("M" + (305 + 17 * i) + " 151v45", "none", RED, 1.1)) + rect(288, 140, 274, 10, SKY, INK, 2) +
      (th === "librairie" ? at(315, 140, books, .66) : at(349, 140, mug, .87) + at(479, 140, mug, .87)) + rect(295, 12, 262, 30, SKY, INK, 2) +
      '<text x="426" y="33" fill="' + RED + '" text-anchor="middle" font-family="Outfit,Inter,sans-serif" font-weight="700" font-size="16" letter-spacing="2">' + sign + "</text>" +
      rep(12, i => path("M" + (295 + i * 21.84) + " 42h21.84l" + (i * 2 - 10) + " 21q-12 14 -23.84 0Z", i % 2 ? SKY : RED, INK, 1.25)) + shadow(227, 213, 44) + portrait(o.hero, 180, 62, 150);
  } else {
    /* home : une pièce, une fenêtre sur la ville, une lampe et une étagère */
    d = rect(60, 28, 150, 104, WARM, INK, 3) + dot(166, 62, 15, SUN) + at(120, 132, land, fr ? .56 : .62) + path("M135 28v104M60 80h150", "none", INK, 1.2) +
      path("M432 70h120M432 118h120") + at(440, 70, rep(5, i => rect(i * 11, -[24, 30, 27, 32, 22][i], 9, [24, 30, 27, 32, 22][i], i === 1 ? RED : SKY, INK, 1))) + at(530, 70, path("M-9 0v-13h18V0ZM0 -13q-11 -9 -8 -18q9 5 8 18q1 -14 10 -17q2 10 -10 17", SKY)) +
      at(470, 118, path("M-14 0v-20h28v20ZM-8 -26h16", SKY)) + path("M430 200V158h130v42M430 170h130", SKY) + rect(438, 146, 44, 14, RED, INK, 5) + floor + two(176, 288);
  }
  return '<svg class="kb-trait' + (o.cls ? " " + o.cls : "") + '" viewBox="0 0 600 236" preserveAspectRatio="xMidYMid slice" aria-hidden="true" fill="none" stroke-linecap="round" stroke-linejoin="round" style="color:' + INK + ";--card:" + SKY + '">' + rect(0, 0, 600, 236, SKY) + d + "</svg>";
};
})(window);
