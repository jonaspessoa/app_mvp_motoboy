# APP MOTO (protótipo navegável)

Site estático de um arquivo só: `index.html`. Sem build, sem dependências para instalar.
Telas conectadas por rotas com hash (`#/login`, `#/mapa`...), então funciona em qualquer hospedagem estática.

## Publicar

**GitHub Pages:** suba esta pasta num repositório → Settings → Pages → Branch `main` / pasta `/ (root)`.

**Vercel:** importe o repositório (ou rode `vercel` na pasta). Framework: *Other*. Sem build command, sem output directory.

## Fluxo
Boas-vindas → Cadastro / Login (+ Recuperar senha) → Mapa → Detalhes da região → Explorar → Perfil → Sair.
Telas internas exigem entrar (sessão simples do navegador, só para demonstração).

Dados de regiões, pedidos/hora e login são demonstrativos. Tailwind e fontes vêm de CDN.
# app_mvp_motoboy
