# Portfólio — Gabriel Albuquerque de Moura Silva

Site estático (HTML, CSS e JavaScript puro, sem build) pronto para o GitHub Pages.

```
index.html              página única
css/style.css           estilos (cores e fontes no topo, em :root)
js/main.js              animações, menu mobile, filtro de projetos
assets/img/gabriel.jpg  foto
assets/img/projetos/    prints dos projetos
assets/img/elementais/  artes do jogo Elementais (cena animada)
.nojekyll               avisa o GitHub Pages para servir os arquivos como estão
```

---

## Como publicar no GitHub Pages

### Opção 1: pelo site do GitHub (sem instalar nada)

1. Entre em https://github.com e clique em **New** (novo repositório).
2. Em **Repository name**, escreva exatamente **`GabrielAlbSilv.github.io`**
   (o seu usuário + `.github.io`). Deixe como **Public** e clique em **Create repository**.
   > Com esse nome o site fica no endereço principal: **https://gabrielalbsilv.github.io**.
   > Se preferir outro nome (ex.: `portfolio`), o endereço vira `https://gabrielalbsilv.github.io/portfolio`.
3. Na página do repositório vazio, clique em **uploading an existing file**.
4. Descompacte o zip e **arraste o conteúdo da pasta `portfolio`** (o `index.html` e as pastas
   `css`, `js` e `assets`) para a área de upload. O `index.html` precisa ficar na raiz do repositório,
   não dentro de outra pasta.
   > O arquivo `.nojekyll` começa com ponto e pode ficar oculto no Windows. Ele não é obrigatório
   > para este site; se não aparecer, pode seguir sem ele.
5. Clique em **Commit changes**.
6. Vá em **Settings → Pages**. Em **Build and deployment**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` e pasta `/ (root)` → **Save**.
7. Espere 1 a 2 minutos e recarregue a página de Settings → Pages. Vai aparecer
   **"Your site is live at …"** com o link.

### Opção 2: pelo Git no terminal

```powershell
cd caminho\para\portfolio
git init
git add .
git commit -m "Portfólio"
git branch -M main
git remote add origin https://github.com/GabrielAlbSilv/GabrielAlbSilv.github.io.git
git push -u origin main
```

Depois faça o passo 6 da opção 1 (Settings → Pages).

### Atualizar o site depois

Edite os arquivos e envie de novo (upload pelo site ou `git add . && git commit -m "..." && git push`).
O GitHub Pages publica sozinho em cerca de 1 minuto. Se não mudar, recarregue com **Ctrl + F5**.

---

## Como editar

- **Textos e projetos:** tudo está em `index.html`. Cada projeto é um bloco `<article class="project">`.
- **Adicionar um projeto:** copie um `<article>` inteiro, troque textos, imagem e links, e use
  `data-cat="jogo"` ou `data-cat="web"` para o filtro. Atualize os números nos botões do filtro.
- **Elementais:** quando tiver o site ou repositório, troque
  `<span class="btn btn--disabled btn--sm" ...>Site em breve</span>` por links como nos outros projetos.
- **Cores:** em `css/style.css`, no bloco `:root` (`--red` é o vermelho principal).
- **Testar no computador:** abra o `index.html` no navegador (duplo clique).

> Os sites do Dragnix e do FiscOn estão no plano gratuito do Render, que "dorme" sem uso.
> O primeiro acesso pode levar até 1 minuto para abrir.
