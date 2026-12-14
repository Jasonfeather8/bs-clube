# Regras do bolão (domínio)

Documento de referência das regras de negócio do bolão. Descreve **o modelo alvo** definido com o cliente.
Leia antes de alterar qualquer coisa relacionada a bolão, rodada, ranking, apuração, prêmio ou datas.

> **Status da implementação:** as regras abaixo são o **alvo** e já estão implementadas de ponta a ponta.
> Etapa 1 (banco): tabela `pool_rounds`, RPC `publish_pool_round`, ranking e acertos acumulados.
> Etapa 2 (admin): publicação e correção de rodadas, histórico de rodadas no detalhe do bolão e as quatro datas
> separadas. Etapa 3 (apostador): progresso até a meta em Meus Jogos, quebra por rodada no detalhe da aposta,
> ranking acumulado em Resultados e no modal de Participantes, carrossel limitado às rodadas do bolão e
> "Rodada X/20" na vitrine. Ao alterar qualquer uma dessas telas, mantenha a regra deste documento.

## Conceitos

- **Bolão (pool):** sala com um número fixo de cotas. Um bolão cobre **vários concursos** até atingir o objetivo.
- **Rodada:** um concurso publicado dentro do bolão. Um bolão tem no máximo **20 rodadas**.
- **Cota:** uma aposta com 6 dezenas. O valor da cota é **único** e cobre todas as rodadas do bolão.
- **Meta:** ter **as 6 dezenas da cota sorteadas ao menos uma vez**, somando todas as rodadas.
- **Apuração:** pagamento do prêmio e encerramento do bolão. Acontece **uma única vez** por bolão.

## Regra de acerto

- O acerto é **acumulado por rodada**, contando **dezenas distintas**.
- Uma dezena sorteada em mais de uma rodada conta **apenas uma vez**.
- Portanto o progresso de uma cota vai de `0/6` a `6/6`, e a meta é atingir `6/6`.
- Exemplo: a cota `10 14 27 28 37 57` fecha a meta quando essas 6 dezenas tiverem saído, em qualquer
  combinação de rodadas.

## Encerramento

- O bolão **só encerra quando ao menos uma cota atinge a meta** (6/6).
- **Só a meta paga.** Quem acerta 5 não recebe nada. Não existe premiação por quadra, quina ou acerto parcial.
- Atingida a meta, o bolão é encerrado **naquela rodada** e apurado imediatamente.
- **Teto de 20 rodadas.** Se ninguém atingir a meta até a 20ª rodada, o bolão encerra assim mesmo e o prêmio
  é rateado entre as cotas com o **maior acúmulo**. Este é um caminho de exceção, considerado improvável.

## Rateio

- O valor do prêmio é o arrecadado menos o percentual da casa (`house_percentage` / `winner_percentage`).
- Se **duas** cotas atingirem a meta na mesma rodada, o prêmio é **dividido por 2**; se **três**, por 3; e assim
  por diante, em partes iguais. A sobra de arredondamento vai para a última cota paga, como já ocorre hoje.

## Venda de cotas

- Um bolão vende cotas enquanto estiver com status `open` ou `late_registration`.
- **Ninguém entra depois da primeira rodada.** Publicar a 1ª rodada fecha a venda (`status = 'closed'`).
- Não existe entrada tardia no meio das rodadas. Para novas entradas, cria-se **outro bolão** (outra sala).
- Um bolão pode iniciar as rodadas sem ter preenchido todas as vagas.

## Datas

São **quatro** datas distintas e nenhuma pode ser reaproveitada no lugar de outra:

| Data | Onde vive | Significado |
| --- | --- | --- |
| Criação do bolão | `pools.created_at` | Quando o bolão foi criado. |
| Data do sorteio | `draws.draw_date` (uma por rodada) | O cadastro do bolão cria apenas uma **previsão** (rascunho de sorteio, sem concurso); a data oficial é confirmada ao publicar a rodada. |
| Publicação da rodada | `pool_rounds.published_at` | Quando as dezenas daquela rodada foram publicadas no sistema. |
| Conclusão do bolão | `pools.settled_at` / `prize_settlements.created_at` | Quando o bolão foi apurado e encerrado. |

### Defeito corrigido no modelo antigo

Antes existia apenas `draws.draw_date`, e ela era **sobrescrita** no momento da apuração. Como o modal admin
exibia esse mesmo campo como "Data do sorteio" e também como "Resultado publicado", a data de conclusão acabava
aparecendo como se fosse a do sorteio, e a data de criação (`pools.created_at`) não era exibida em lugar nenhum.
As quatro datas da tabela acima são a correção: cada uma tem sua origem própria e nenhuma é reaproveitada no
lugar de outra.

## Ciclo de vida

1. **Criado** — `status = 'open'`, sem rodadas. Vende cotas.
2. **Vagas preenchidas** — `status = 'closed'` (trigger automático) quando `filled_slots` atinge `total_slots`.
   Continua aguardando a 1ª rodada.
3. **Em andamento** — a partir da publicação da 1ª rodada. Venda encerrada. Acumula rodadas (1 a 20).
4. **Concluído** — `status = 'completed'`, com apuração registrada em `prize_settlements`. Não aceita novas
   rodadas nem edição.
5. **Inativo** — `status = 'inactive'`, retirado da vitrine. Bolão já concluído não pode ser inativado.

## Operação administrativa

- O concurso é informado apenas na publicação da rodada, é único no sistema e normalizado (sem zeros à esquerda).
  O cadastro do bolão não informa concurso.
- **Publicar rodada:** informa concurso, **data do sorteio** e as 6 dezenas. A 1ª rodada fecha a venda. A
  publicação **não apura**, a menos que alguém atinja a meta naquela rodada. Se o concurso já existe, os dados
  oficiais de dezenas e data são preservados, e as dezenas informadas devem ser idênticas às oficiais.
- **Corrigir rodada:** é uma ação explícita, feita por **"Corrigir rodada"**. As dezenas de uma rodada podem ser
  reeditadas **enquanto o bolão não estiver apurado**; a correção fica registrada em `public.pool_round_audit`
  (quem, quando e dezenas antes/depois) e é recusada quando o concurso já foi usado na apuração de outro bolão.
  Depois da apuração, nada é editável.
- Um concurso pode ser compartilhado entre bolões diferentes (o `draws` é global); o vínculo do bolão com cada
  rodada é o que define o histórico.
- **Excluir bolão concluído:** somente bolões com status `completed` podem ser excluídos, a partir de 7 dias
  corridos de `settled_at`. A exclusão inicial é soft delete (`pools.deleted_at`), retirando o bolão da vitrine,
  do ranking, da página de resultado e de Meus Jogos, mas mantendo os dados recuperáveis. Após mais 7 dias de
  carência, o expurgo definitivo (apostas, prêmios e apuração) é disparado sob demanda quando o admin abre a
  lista de bolões. Créditos já lançados na carteira não são estornados.

## Decisões já fechadas com o cliente

- Acerto **acumulado**, contando dezenas distintas (repetição entre rodadas não conta duas vezes).
- **Só 6 acertos** pagam; 5 não recebe nada.
- Empate na mesma rodada: **divisão igual**.
- Cota com **valor único**, cobrindo todas as rodadas.
- **Sem entrada** depois do primeiro sorteio.
- Teto de **20 rodadas**.
