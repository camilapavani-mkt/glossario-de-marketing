/*
  Gera o motion de um termo do Glossario de Marketing, do zero ao site.

  Uso:                          node gerar_motion.js persona
  So o HTML, sem renderizar:    node gerar_motion.js persona --html
  Sem remontar o site:          node gerar_motion.js persona --sem-site

  Le o termo do termos.js, monta o HTML pelo modelo_motion.html, renderiza
  240 quadros com o Chrome do computador e gera MP4 (16s), capa e GIF.
*/
const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

const AQUI = __dirname;                       // _fonte/motion
const FONTE = path.join(AQUI, "..");          // _fonte
const VIDEOS = path.join(FONTE, "videos");
const SAIDA = path.join(AQUI, "saida");       // onde fica o GIF

// --- playwright: instalado fora do Drive, para nao pesar o repositorio ---
const CASA = path.join(os.homedir(), ".claude", "tools", "glossario");
function pegarPlaywright() {
  try { return require("playwright-core"); } catch (e) {}
  try { return require(path.join(CASA, "node_modules", "playwright-core")); } catch (e) {}
  console.error("Falta o playwright-core. Rode uma vez:");
  console.error('  cd "' + CASA + '" && npm install playwright-core');
  process.exit(1);
}

// --- Chrome do computador (nao usamos o navegador que vem com o playwright) ---
function acharChrome() {
  const tentativas = [
    path.join(process.env.LOCALAPPDATA || "", "Google/Chrome/Application/chrome.exe"),
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Google/Chrome/Application/chrome.exe",
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  ];
  for (const c of tentativas) if (c && fs.existsSync(c)) return c;
  console.error("Nao achei o Chrome nem o Edge neste computador.");
  process.exit(1);
}

function acharPython() {
  for (const c of ["python", "python3"]) {
    try { execFileSync(c, ["-V"], { stdio: "ignore" }); return c; } catch (e) {}
  }
  return null;
}

function lerTermos() {
  const src = fs.readFileSync(path.join(FONTE, "termos.js"), "utf8");
  return new Function(src + "; return TERMOS;")();
}

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

// --- monta o HTML do motion a partir do modelo ---
function montarHtml(t) {
  const modelo = fs.readFileSync(path.join(AQUI, "modelo_motion.html"), "utf8");
  const logo = fs.readFileSync(path.join(FONTE, "logo_cafe.b64"), "utf8").trim();
  const m = t.motion || {};
  const curtos = m.passos || t.aplicar.map(function (p) { return p[1]; });

  const cartoes = t.aplicar.map(function (passo, i) {
    const atraso = i * 2;
    const nn = String(i + 1).padStart(2, "0");
    return [
      '<div class="c" style="animation-delay:' + atraso + 's;border-radius: 12px; padding: 24px 28px; display: flex; flex-direction: column; gap: 8px;">',
      "<div style=\"font-family: 'Instrument Serif', Georgia, serif; font-size: 44px; line-height: 1;\">"
        + '<span class="nn" style="margin-right: 12px;animation-delay:' + atraso + 's">' + nn + "</span>" + esc(passo[0]) + ".</div>",
      '<div style="font-size: 36px; line-height: 1.25;">' + esc(curtos[i]) + "</div>",
      "</div>",
    ].join("\n");
  }).join("\n");

  // A linha em italico so aparece quando o nome original e diferente do termo.
  const linhaEn = (t.en && t.en.toLowerCase() !== t.termo.toLowerCase())
    ? "\n<div style=\"font-family: 'Instrument Serif', Georgia, serif; font-style: italic; font-size: 36px; line-height: 1.1;\">"
      + esc(t.en) + "</div>"
    : "";

  // Em sigla (termina em maiuscula) o ponto fica solto: aproxima.
  const dotAjuste = /[A-Z]$/.test(t.termo) ? "margin-left:-0.07em;" : "";

  return modelo
    .replace("{{N}}", esc(t.n))
    .replace("{{DOT_AJUSTE}}", dotAjuste)
    .replace("{{TERMO}}", esc(t.termo))
    .replace("{{EN}}", linhaEn)
    .replace("{{PT}}", esc(t.pt))
    .replace("{{DEFINICAO}}", esc(m.def || t.definicao))
    .replace("{{CARTOES}}", cartoes)
    .replace("{{CONTRASTE_A}}", esc(t.contrasteA))
    .replace("{{CONTRASTE_B}}", esc(t.contrasteB))
    .replace("{{LOGO}}", logo);
}

async function renderizar(htmlPath, pasta, quadros) {
  const chromium = pegarPlaywright().chromium;
  fs.mkdirSync(pasta, { recursive: true });
  const b = await chromium.launch({ executablePath: acharChrome() });
  const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  await p.goto("file:///" + htmlPath.split(path.sep).join("/"));
  await p.evaluate(function () { return document.fonts.ready; });
  await p.evaluate(function () { document.getAnimations().forEach(function (a) { a.pause(); }); });
  for (let i = 0; i < quadros; i++) {
    await p.evaluate(function (ms) {
      document.getAnimations().forEach(function (a) { a.currentTime = ms; });
    }, (i * 1000) / 30);
    await p.screenshot({ path: path.join(pasta, "f" + String(i).padStart(4, "0") + ".png") });
  }
  await b.close();
}

function ff(args) {
  execFileSync("ffmpeg", ["-y", "-loglevel", "error"].concat(args), { stdio: "inherit" });
}

(async function () {
  const args = process.argv.slice(2);
  const id = args.find(function (a) { return a.indexOf("--") !== 0; });
  const soHtml = args.indexOf("--html") >= 0;
  const semSite = args.indexOf("--sem-site") >= 0;
  if (!id) {
    console.error("Falta o id do termo. Exemplo: node gerar_motion.js persona");
    process.exit(1);
  }

  const t = lerTermos().find(function (x) { return x.id === id; });
  if (!t) {
    console.error("Nao achei o termo " + id + " no termos.js.");
    process.exit(1);
  }

  const htmlPath = path.join(AQUI, "motion_" + id + ".html");
  fs.writeFileSync(htmlPath, montarHtml(t), "utf8");
  console.log("1/5  HTML:   " + htmlPath);
  if (soHtml) return;

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "glossario-"));
  await renderizar(htmlPath, tmp, 240);
  console.log("2/5  240 quadros renderizados");

  const base = path.join(tmp, "base.mp4");
  ff(["-framerate", "30", "-i", path.join(tmp, "f%04d.png"), "-c:v", "libx264",
      "-pix_fmt", "yuv420p", "-crf", "18", "-movflags", "+faststart", base]);

  fs.mkdirSync(VIDEOS, { recursive: true });
  fs.mkdirSync(SAIDA, { recursive: true });
  const mp4 = path.join(VIDEOS, id + ".mp4");
  const jpg = path.join(VIDEOS, id + ".jpg");
  const gif = path.join(SAIDA, id + ".gif");

  ff(["-stream_loop", "1", "-i", base, "-c", "copy", "-movflags", "+faststart", mp4]);
  ff(["-i", path.join(tmp, "f0030.png"), "-q:v", "4", jpg]);
  console.log("3/5  MP4 (16s) e capa em " + VIDEOS);

  ff(["-i", base, "-vf",
      "fps=8,scale=600:-1:flags=lanczos,split[a][b];[a]palettegen=stats_mode=full[p];[b][p]paletteuse=dither=bayer:bayer_scale=3",
      gif]);
  const mb = fs.statSync(gif).size / 1048576;
  console.log("4/5  GIF: " + gif + "  (" + mb.toFixed(2) + " MB)" + (mb > 5 ? "   ATENCAO: passou de 5 MB" : ""));

  fs.rmSync(tmp, { recursive: true, force: true });

  if (semSite) { console.log("5/5  site nao remontado (--sem-site)"); return; }
  const py = acharPython();
  if (!py) { console.log("5/5  Python nao encontrado. Rode o build.py na mao."); return; }
  // PYTHONUTF8=1 porque o build.py quebra nos acentos com o padrao do Windows.
  execFileSync(py, [path.join(FONTE, "build.py")], {
    stdio: "inherit",
    env: Object.assign({}, process.env, { PYTHONUTF8: "1" }),
  });
  console.log("5/5  site remontado: " + path.resolve(FONTE, "..", "site", "index.html"));
})();
