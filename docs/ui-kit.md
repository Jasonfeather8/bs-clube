# UIKit BS Club

Guia visual da interface. É a fonte de verdade para criar ou reestilizar qualquer tela.

## 1. Paleta

| Papel | Classes (Tailwind) | Hex |
| --- | --- | --- |
| Fundo da aplicação | `bg-brand-bg` | `#050806` |
| Superfície de painel | `bg-brand-surface` | `#0a1310` |
| Superfície elevada (cabeçalho de tabela, faixas) | `bg-brand-surface-2` | `#0e1a15` |
| Borda | `border-brand-line` | `#1b3a2a` |
| Borda forte | `border-brand-line-strong` | `#2a5540` |
| Verde da marca | `bg-brand-green` / `text-brand-green` | `#22c55e` |
| Verde claro (destaques e textos sobre escuro) | `brand-green-bright` | `#4ade80` |
| Verde escuro (gradientes) | `brand-green-deep` | `#16a34a` |
| Verde profundo (fundos de selo) | `brand-green-dark` | `#052916` |
| Texto principal | `text-brand-text` | `#f2f7f4` |
| Texto secundário | `text-brand-muted` | `#8fa79b` |
| Texto apagado (rótulos micro) | `text-brand-dim` | `#5e7469` |
| Amarelo (botões secundários, valores, 6/6) | `text-brand-amber` / `text-brand-amber-soft` | `#facc15` / `#fde047` |
| Vermelho (em andamento, alertas) | `text-brand-red` | `#ef4444` |
| Teal (5/6 acertos) | `text-brand-teal` | `#2dd4bf` |

> As escalas `slate`, `emerald` e `amber` foram remapeadas para esta paleta em `src/index.css`.
> Código legado com `slate-*`/`emerald-*` já aparece na identidade nova; em código novo prefira os tokens `brand-*`.

## 2. Tipografia

- Títulos e botões: `font-heading` (Outfit), `font-black`/`font-extrabold`, **caixa alta**, `tracking-tight`.
- Texto corrente e tabelas: `font-sans` (Inter).
- Rótulos de coluna, metadados e legendas: classe `.micro-label` (10px, caixa alta, `letter-spacing: 0.16em`).
- Números de dezena, cotas e valores: `font-mono` com `font-bold`.
- Valores em destaque (prêmios, saldo): `text-brand-green-bright` ou `text-brand-amber-soft`.

## 3. Componentes base (definidos em `src/index.css`)

| Classe | Uso |
| --- | --- |
| `.panel` | Painel padrão: superfície escura, borda verde de 1px, `rounded-2xl`. |
| `.panel-header` | Cabeçalho de painel/tabela com fundo elevado e borda inferior. |
| `.section-bar` | Barrinha verde vertical de 4px que antecede o título da seção. |
| `.section-title` | Título de seção em caixa alta, Outfit, branco. |
| `.micro-label` | Rótulo micro em caixa alta. |
| `.chip` | Pílula verde (filtros, seleções, status de bolão). |
| `.btn-primary` | Ação principal: gradiente verde, texto escuro, caixa alta. |
| `.btn-amber` | Ação secundária: contorno amarelo (“Conferir Bolão”, “Surpresinha”). |
| `.btn-outline` | Ação contornada verde. |
| `.status-live` / `.status-done` / `.status-warn` | Selos de estado (em andamento / finalizado / aguardando). |
| `.progress-track` / `.progress-fill` | Barra de progresso verde. |
| `.lottery-ball` (+ `.selected`) | Dezena da grade: círculo de 44px (38px no mobile), verde quando marcada. |
| `.slot-ball` (+ `.filled`) | Dezena da cartela atual: círculo de 40px (32px no mobile). |
| `.rank-ball` (+ `.match`) | Dezena compacta nas tabelas de ranking. |
| `.glass-card` / `.glass-header` | Painéis translúcidos legados (mantidos). |

Utilitários podem sobrescrever as classes acima (elas vivem na camada `components`), por exemplo `.panel rounded-3xl`.

## 4. Regras gerais

- Fundo da página é `bg-brand-bg`; a página já recebe um brilho verde no topo pelo `body`.
- Cards e tabelas: `rounded-2xl`; tiles internos `rounded-xl`; pílulas `rounded-full`.
- Cabeçalho de tabela: `.panel-header` + `.micro-label`; linhas separadas por `divide-brand-line/60`.
- Linha alternada: `even:bg-brand-surface-2/40`; linha em destaque (o próprio usuário): `bg-brand-green/10`.
- Títulos de seção sempre com `.section-bar` + `.section-title`.
- Nunca usar azul/cinza-azulado; a paleta é preto-esverdeada.
- Manter acessibilidade: `aria-*`, `role`, `label`, foco visível (`focus-visible:ring-2 focus-visible:ring-brand-green-bright`), contraste e `motion-reduce`.
- Não alterar dados, consultas, RPCs, RLS ou regras de negócio. Mudanças aqui são de interface (visual, rótulos e organização da tela).
- Sem novas dependências. Ícones seguem Font Awesome (`fa-solid`), imagens em `public/assets`.

## 5. Telas

### Home (bolões)

- Título da página: “Escolha 6 números e torça” em `font-heading`, branco.
- Seção aberta: `.section-bar` + “Bolões abertos” e, em verde, “(JOGUE AQUI)” seguido de três chevrons verdes apontando para baixo (`fa-angles-down`), com `animate-bounce` e `motion-reduce:animate-none`.
- Seção fechada: “Bolões encerrados e concluídos” + `.micro-label` “Acompanhe os resultados” à direita.
- Bolão aberto em destaque: borda verde brilhante e glow; mostra “N jogos esperando para se completar”, o total de pessoas, “X / Y pessoas”, barra `.progress-*` e o percentual; botão `.btn-primary` “Jogar agora” com chevron.
- Tabela desktop: colunas `JOGO`, `BUY-IN (ENTRADA)`, `PRÊMIO ESTIMADO`, `DATA DO SORTEIO`, `TIPO`, `ESTADO`, `ACOMPANHE OS RESULTADOS`, `AÇÃO`.
- Estados: `.status-live` “Em andamento” + valor arrecadado; `.status-done` “Finalizado”/“Concluído”; `.status-warn` “Aguardando”.
- `ACOMPANHE OS RESULTADOS`: “X / Y” e percentual com barra `.progress-*`.
- `AÇÃO`: botão “Conferir” contornado — vermelho quando o bolão está em andamento, verde quando encerrado.
- Legenda ao pé: quadrado verde “Linha destacada: bolão em que você está participando”, ponto verde pulsante “Sorteios e vagas sincronizados em tempo real” e, à direita, “Estilo Sit & Go - v1.0”.
- Os filtros existentes continuam funcionando, em formato de chips compactos.

### Resultados

- Seção `BIG 10`: painel com `.section-bar` + título e, à direita, `.micro-label` “Última atualização: dd/mm/aaaa hh:mm” (usar a data mais recente disponível; omitir se não houver).
- Cada linha: selo de ordem (1º em verde, demais neutros), ícone de calendário + data, as dezenas da rodada em quadradinhos escuros e, em verde, as dezenas que já saíram no bolão. A linha continua selecionando a rodada.
- Seção `Ranking do Bolão`: `.section-bar` + título e, à direita, `.chip` com troféu e o nome do bolão selecionado.
- Busca: campo escuro com borda verde, ícone de lupa e placeholder “Procurar participante…”.
- Faixa de metadados: “Bolão · Concurso: X · Dezenas: 6 · Cota: R$ X · Sorteio: dd/mm/aaaa” em `.panel-header`.
- Tabela de ranking: colunas `Ord`, `Nome`, `Dezenas`, `Acertos`, `Prêmio`; faixa de grupo por acertos (6 → verde, 5 → teal, 4 → amarelo, 3 → neutro); `Acertos` em amarelo quando a meta é atingida, teal em 5/6, verde nos demais casos com acerto; prêmio em verde; linha do usuário destacada.

### Resultado do Bolão

- Topo: link “Voltar” com seta à esquerda e título centralizado “Resultado do Bolão” com troféu amarelo.
- Card do vencedor: brilho verde radial, selo “VENCEDOR”, nome em caixa alta com louros dourados e avatar; confete mantido.
- Painel “Dezenas Vencedoras” separado, com as seis dezenas em verde brilhante.
- Faixa com quatro tiles: Jogo, Data do Sorteio, Participantes e Prêmio (ícones verde/verde/verde/amarelo, rótulo micro e valor em branco).
- Botão de largura total “Ver Ranking Completo” em `.btn-outline` com seta.

### Seleção de Dezenas

- Faixa verde com “ESCOLHA SEUS 6 NÚMEROS E BOA SORTE!” e trevo; abaixo, barra preta com “FAÇA SEU JOGO E APOSTE AQUI” e três setas amarelas animadas. Toda a faixa leva à grade.
- “MONTE SEU JOGO” + rótulo amarelo “6 Dezenas (1 a 60)”.
- Ações: “Surpresinha” (`.btn-amber`), atalhos “+1 Jogo”, “+2 Jogos”, “+4 Jogos” e “Limpar”.
- Grade de 10 colunas em qualquer largura, dentro de um `.panel`, com `.lottery-ball`.
- “Cartela atual:” com os seis espaços (`.slot-ball`).
- Botão “+ Adicionar este jogo à lista (1 Cota)” em `.btn-outline`, desabilitado enquanto a cartela está incompleta.
- Barra inferior fixa: “Valor do Jogo”, “Total” e botão `.btn-primary` “Confirmar Jogo”.

### Meus Jogos

- Título “MEUS JOGOS” com ícone em quadrado verde.
- “Selecione o Concurso” em `.micro-label` e abas dos concursos em pílulas (ativa preenchida em verde com texto escuro).
- Card por bolão: cabeçalho `.panel-header` com nome + concurso e a contagem de jogos.
- Tabela: `#`, dezenas e botão amarelo “Conferir Bolão” com lupa.

### Carteira, Perfil, Login e Admin

- Herdam os tokens e classes deste guia. Ajustar apenas contrastes e detalhes que destoem do padrão.
