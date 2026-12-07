# Fonte do Glossário de Marketing

Tudo o que o Claude precisa para criar um termo novo e atualizar o site, em qualquer conversa.

## Arquivos

- `termos.js`: a lista TERMOS com cada verbete (sigla, nome, tradução, definição, por que importa, modelo, passos, contraste, vídeo, data). **É a única fonte de texto.** O site e o motion saem daqui.
- `site.src.html`: estrutura e estilo do site (marcadores `__TERMOS__`, `__LOGO_CAFE__`, `__LOGO_LEITE__`)
- `build.py`: gera o `index.html` único (vídeos embutidos) em `GLOSSARIO/site`
- `motion/modelo_motion.html`: o modelo do motion, com lacunas. **Mexer aqui muda o visual de todos os termos.**
- `motion/gerar_motion.js`: monta o motion de um termo, renderiza e gera MP4, capa e GIF
- `motion/saida/`: os GIFs gerados
- `videos/`: motion (.mp4) e capa (.jpg) de cada termo, com o id do termo em minúsculas
- `fonts/`: Instrument Serif e Archivo do Design System C&P. Migradas em 07/12/2026; os arquivos da Fraunces e da DM Sans continuam na pasta, sem uso.

## Termo novo, do começo ao fim

**1. Escrever o verbete em `termos.js`**, copiando o formato dos outros. O campo `motion` é o que aparece na arte:

```js
motion: {
  def: "...",        // opcional: uma definição mais curta, só para a arte
  passos: [          // os 4 complementos curtos, um por cartão
    "Uma pessoa só, com nome e rotina",
    "O dia dela e o que a trava",
    "As palavras que ela usa",
    "Para ela, e só para ela"
  ]
}
```

Sem o campo `motion`, a arte usa os textos longos do site e fica apertada.

**2. Rodar um comando só**, de dentro da pasta `motion`:

```
node gerar_motion.js persona
```

Isso monta o HTML, renderiza 240 quadros com o Chrome do computador, gera o MP4 de 16 segundos e a capa em `videos/`, o GIF em `motion/saida/` e já remonta o site.

Variações: `--html` gera só o HTML (para conferir antes de renderizar) e `--sem-site` pula o build.py.

**3. Conferir** alguns quadros e a página em `GLOSSARIO/site/index.html#id-do-termo`.

**4. Entregar** o GIF em `SOCIAL MEDIA\LINKEDIN\<Mês>\IN_<dd.mm>_glossario-<TERMO>.gif`. O MP4 e a capa ficam só em `videos/`, que é o que o site usa.

**5. Publicar:** Camila arrasta a pasta `site` no Netlify (projeto glossariomarketing-camilapavani → Deploys).

## O que o modelo faz sozinho

- **Tamanho do termo:** começa em 184px e encolhe até caber na linha. Sigla curta (ICP) fica grande; palavra longa (Persona) encolhe sozinha.
- **Ponto do termo:** em sigla (termo que termina em maiúscula) ele entra 0,07em para a esquerda, senão fica solto na Instrument Serif.
- **Nome original:** a linha em itálico só aparece quando o nome original é diferente do termo. Em "Persona", que é igual nos dois, ela some.
- **Animação:** os 4 cartões acendem de 2 em 2 segundos, o número vira Areia e o ponto do termo pulsa. 8 segundos, repetidos duas vezes.

## Como rodar neste computador (Windows)

- O **ffmpeg** já está instalado e funciona.
- O **Playwright** fica fora do Drive, para não pesar a pasta. Instalar uma vez só:
  `cd "%USERPROFILE%\.claude\tools\glossario" && npm install playwright-core`
- O `gerar_motion.js` acha o **Chrome** do computador sozinho (e cai no Edge se não achar).
- O `build.py` quebra nos acentos com o padrão do Windows. Rodando pelo `gerar_motion.js` isso já está resolvido. Na mão, é `PYTHONUTF8=1 python build.py` (e `python`, não `python3`).
