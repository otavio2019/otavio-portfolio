# Imagens de diplomas e certificados

Os cartões da seção **Diplomas e certificados** (página `/curriculo`) buscam as imagens nesta pasta.
Enquanto um arquivo não existe, o cartão mostra um placeholder com o ícone de certificado — nada quebra.

## Nomes esperados

| Arquivo | Cartão |
| --- | --- |
| `ao-merito.jpg` | Diploma "Ao Mérito" — Exército Brasileiro / Tiro de Guerra 07-002 (2023) |
| `formacao-cabo.jpg` | Formação de Cabo Reservista — Exército Brasileiro / TG 07-002 (2023) |
| `unifip-ads-experience.jpg` | 4º ADS Experience, Comissão de Organização (20h) — UNIFIP (2025) |
| `senac-python.jpg` | Aplicações Web com Python (60h) — Senac Paraíba (2023) |
| `senac-iot.jpg` | Segurança da Informação para IoT (40h) — Senac Paraíba (2023) |
| `senac-sistemas.jpg` | Sistemas Operacionais e Aplicativos de Escritório (72h) — Senac Paraíba (2023) |
| `brigada-incendio.jpg` | Brigada de Incêndio / NR 23 (6h) — Tiro de Guerra 07-002 (2023) |
| `millenium.jpg` | Operacional e Gestão Empresarial (160h) — Millenium Formação Profissional (2018) |

## Regras rápidas

- Use **imagem** (`.jpg`, `.png` ou `.webp`), não PDF — o navegador não renderiza PDF dentro de `<img>`.
- Os cartões têm moldura 4:3 e usam `object-fit: contain`, então documentos em pé ou deitados aparecem
  inteiros, sem corte. Prefira pelo menos 1000 px de largura e algo em torno de 100–200 KB por arquivo.
- Para adicionar um diploma novo ou trocar o nome do arquivo, edite a lista `diplomas` em
  `client/src/pages/Resume.tsx`.
- Caminho público no site: `/images/diplomas/nome-do-arquivo.jpg`.
