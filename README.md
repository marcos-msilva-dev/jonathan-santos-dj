# DJ Jonathan Santos — site institucional

Protótipo de alta fidelidade, mobile-first, para apresentação ao cliente. O site reúne a identidade real do DJ Jonathan Santos, sua trajetória, diferenciais e os dois primeiros pacotes de serviço descritos no material fornecido.

## Status

- Página única (`index.html`), responsiva e pronta para revisão.
- Formulário de contato sem backend: valida os campos e abre o WhatsApp com a mensagem já preenchida.
- Conteúdo, imagens, links e pacotes revisados. Nenhum preço, serviço ou característica foi inventado.
- Valores e disponibilidade aparecem como **“sob consulta”**, pois não constam no material de origem.

## Fontes de conteúdo

- **Bio, trajetória e redes sociais**
  `TRABALHOS EM WORD/Trabalho pronto OFICIAL/PRESS KIT - DJ JONATHAN SANTOS.docx`
- **Pacotes 01 e 02**
  `TRABALHOS EM WORD/Backups/backup black 11-05 - LINK INSERIDO.docx`
- **Imagens**
  `TRABALHOS EM WORD/Jonathan DJ imagens/`

### Pacotes publicados

1. **Som + DJ** — 2 caixas acústicas, 1 mesa de som e 1 microfone; ambientes pequenos e médios; música ambiente ou festa discreta; 6 horas; sem iluminação de pista.
2. **Som + Iluminação + DJ** — 4 caixas acústicas profissionais, 1 mesa de som e 1 microfone; 2 moving heads beam 5R em duas torres, 2 bolas maluca LED, 2 lasers, 1 máquina de fumaça e curtinha LED; torres de 2 m; 220 V; ambientes pequenos e médios; baladas, coquetéis, jantares e aniversários; 6 horas.

Os pacotes 03/04 e os pacotes adicionais de equipamentos do arquivo `Pacotes adicionais - DJ Jnathan Santos.docx` **não foram publicados**, conforme o escopo definido.

## Imagens

- As imagens originais foram copiadas para `assets/source-images/` (exceto a pasta `Contrato`).
- As versões usadas no site estão otimizadas em WebP/JPEG dentro de `assets/img/`, com `srcset`, `sizes`, dimensões explícitas e carregamento adequado.
- A galeria usa as melhores fotos de evento disponíveis no repositório; capturas de tela de “Prova social” não foram usadas para preservar a privacidade de terceiros e evitar textos fora de contexto.
- **Atenção:** `assets/source-images/` tem cerca de 55 MB. Não é necessário enviar essa pasta para produção; ela fica no projeto como cópia de trabalho e referência.

## Estrutura

```
index.html
assets/
  css/main.css
  js/main.js
  fonts/            # Bricolage Grotesque, Instrument Serif e Space Grotesk
  img/              # imagens otimizadas, logo e favicon
  source-images/    # cópia das imagens originais do cliente
README.md
```

## Como visualizar

Na pasta do projeto:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Acesse `http://127.0.0.1:4173/`.

## Direção de arte e implementação

- Estética editorial “after hours”: preto quase absoluto, osso e verde-limão ácido.
- Tipografia display expressive + serifada itálica para acentos + grotesca para interface.
- Animações com IntersectionObserver e CSS (`prefers-reduced-motion` respeitado), parallax discreto no hero, marquee da galeria, inclinação sutil dos cards apenas em ponteiro fino.
- HTML semântico, navegação por teclado, foco visível, menu móvel com focus trap, skip link, textos alternativos e contraste revisado.
- SEO básico: title, description, canonical, Open Graph, Twitter Card e JSON-LD (`Person`).
- Links reais:
  - WhatsApp: `https://wa.me/5565984153104`
  - Instagram: `https://www.instagram.com/jonathansantos_dj/`
  - YouTube: `https://www.youtube.com/@djjonathansantos3420`

## QA realizado

- Testes em 360, 390, 768, 1024 e 1440 px: sem overflow horizontal, sem texto cortado e sem imagens quebradas.
- Menu móvel, âncoras, foco, formulário, validação, `min` da data e URL do WhatsApp testados.
- Lighthouse:
  - Mobile: Performance **99**, Accessibility **100**, Best Practices **100**, SEO **100**
  - Desktop: Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**
- Observação: os avisos restantes de performance são de cache/minificação do servidor local de teste. Em hospedagem estática com cache e compressão, esses pontos se resolvem.

## Pendências e validações com o cliente

- Confirmar a política de valores: manter “sob consulta” ou publicar valores a partir de X.
- Confirmar cidade/região de atendimento e se há deslocamento incluso.
- Validar se os dois pacotes continuam com 6 horas e as especificações atuais.
- Autorizar (ou não) o uso de depoimentos e capturas de “Prova social”; por segurança, não foram publicados.
- Enviar logo em vetor (SVG/PDF), se existir, para substituir o PNG atual.
- Definir domínio, e-mail profissional e política de privacidade/LGPD, caso o formulário passe a ter backend.
- Substituir ou complementar a galeria com fotos e vídeos novos em alta resolução, se o cliente tiver.

---

Protótipo desenvolvido para revisão. Conteúdo e imagens pertencem a DJ Jonathan Santos.
