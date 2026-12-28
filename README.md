# DJ Jonathan Santos — site institucional

Protótipo de alta fidelidade, mobile-first, para apresentação ao cliente. O site reúne a identidade real do DJ Jonathan Santos, sua trajetória, diferenciais, pacotes e adicionais descritos no material fornecido.

## Status

- Página única (`index.html`), responsiva e pronta para revisão.
- Formulário de contato sem backend: valida os campos e abre o WhatsApp com a mensagem já preenchida.
- Conteúdo, imagens, links e pacotes revisados. Nenhum preço, serviço ou característica foi inventado.
- Valores e disponibilidade aparecem como **“sob consulta”**, pois não constam no material de origem.

## Fontes de conteúdo

- **Bio, trajetória e redes sociais**
  `TRABALHOS EM WORD/Trabalho pronto OFICIAL/PRESS KIT - DJ JONATHAN SANTOS.docx`
- **Pacotes e adicionais**
  `TRABALHOS EM WORD/Trabalho pronto OFICIAL/Pacotes adicionais - DJ Jnathan Santos.pdf`
  `TRABALHOS EM WORD/Jonathan DJ imagens/Equipamentos/atual/` (composições e fotos reais)
  Descrições de Básico, Plus e Premium fornecidas pelo cliente.
- **Imagens**
  `TRABALHOS EM WORD/Jonathan DJ imagens/`

### Pacotes e adicionais publicados

1. **Pacote 01** — estrutura com DJ profissional e som de qualidade: caixas de 15 polegadas + subwoofers, mesa de som, microfone e bancada personalizada; ideal para festas, aniversários e eventos sociais.
2. **Pacote 02 — com até 3 opções**:
   - **Básico** — estrutura moderna e compacta com 2 caixas em tripés, 2 torres de iluminação, 2 Moving Head, mesa controladora, notebook e estrutura de DJ em tecido preto.
   - **Plus** — 2 caixas, 2 subwoofers, palco em pórtico preto, 2 Moving Head, 2 painéis LED, 2 globos espelhados, iluminação decorativa e cabine estofada.
   - **Premium** — cabine com TV integrada, treliças com moving heads e LED azul, pergolado com 4 moving heads, caixas sobre subwoofers e colunas com iluminação roxa.
3. **Pacote 03** — estrutura completa para bandas ao vivo: sonorização de alta potência, backline completo, box truss com iluminação profissional, máquinas de fumaça e painel de LED.
4. **Adicionais** — equipamento para cerimônia religiosa (disponível para alugar), iluminação decorativa, pista de LED Paris e painel de LED P3.

Nenhum preço é publicado: valores e disponibilidade ficam sempre **sob consulta** via WhatsApp.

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

Abra a pasta do projeto no VS Code e use **Go Live** (Live Server). Como alternativa, é possível servir a pasta com qualquer servidor estático.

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
- Pacotes: acordeão de composição (`<details>`), troca de fotos dos adicionais (botão/toque/hover) e animações de entrada testados.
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
