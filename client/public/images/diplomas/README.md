# Imagens de diplomas e certificados

Os cartões da seção **Diplomas e certificados** (página `/curriculo`) buscam as imagens nesta pasta.
Enquanto um arquivo não existe, o cartão mostra um placeholder com o ícone de certificado — nada quebra.

## Nomes esperados

| Arquivo | Cartão |
| --- | --- |
| `ao-merito.jpg` | Diploma "Ao Mérito" — Exército Brasileiro / Tiro de Guerra 07-002 |
| `senac-python.jpg` | Aplicações Web com Python (60h) — Senac Paraíba |
| `senac-iot.jpg` | Segurança da Informação para IoT (40h) — Senac Paraíba |
| `senac-sistemas.jpg` | Sistemas Operacionais e Aplicativos de Escritório (72h) — Senac Paraíba |
| `brigada-incendio.jpg` | Brigada de Incêndio / NR 23 (6h) — Tiro de Guerra 07-002 |

## Regras rápidas

- Use **imagem** (`.jpg`, `.png` ou `.webp`), não PDF — o navegador não renderiza PDF dentro de `<img>`.
- Prefira fotos na horizontal ou quadradas, com pelo menos 800 px de largura; o cartão recorta em 4:3.
- Para adicionar um diploma novo ou trocar o nome do arquivo, edite a lista `diplomas` em
  `client/src/pages/Resume.tsx`.
- Caminho público no site: `/images/diplomas/nome-do-arquivo.jpg`.
