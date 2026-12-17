# Regras de Negócio — Financeiro JBC ELETRO

Documento de referência com as regras de importação, cruzamento (`PROCV`) e cálculo financeiro para a planilha base da JBC ELETRO.

---

## 1. Princípio Geral — Referência por Cabeçalho
> **REGRA OBRIGATÓRIA:** Todas as leituras, cruzamentos (`PROCV`) e cálculos devem usar o **nome do cabeçalho da coluna** como referência (ex.: `Preço`, `Recebido`, `Produto`, `Pedido`, etc.), e **nunca** depender de letras de coluna fixas. As letras abaixo servem apenas como referência da estrutura atual — se a ordem das colunas mudar, o programa deve localizar cada coluna pelo seu cabeçalho.

---

## 2. Planilha Base (Google Sheets)
- **URL:** `https://docs.google.com/spreadsheets/d/1UoWzmFYMdOEJzk---pOVBzmTcwmsZvm6k80Zdz1NFKw/edit?gid=1604401187#gid=1604401187`
- **Tabela principal de pedidos:** colunas `A:N` (a partir da linha 154 na aba mensal, ex.: `Jan`).
- **Tabela de custos de produtos:** colunas `S:T`
  - `S`: SKU do produto
  - `T`: Custo unitário do produto

### Estrutura das colunas (`A:N`)
| Coluna | Nome | Origem / Regra |
|---|---|---|
| `A` | Duplicado | **`X` em vermelho** se o pedido (`K`) aparecer 2 ou mais vezes |
| `B` | Marketplace | Loja / canal (ex.: `Shopee JBC`, `Mercado Livre JBC`, `Amazon JBC`) |
| `C` | Unid | Quantidade de unidades do produto no pedido |
| `D` | Produto | SKU do produto (via `PROCV` na planilha de pedidos/vendas) |
| `E` | Preço | Preço do produto |
| `F` | Recebido | Quantia total lançada / líquida recebida |
| `G` | Lucro Bruto | `Recebido (F) - (Unid (C) * Custo (PROCV))` |
| `H` | Comissão | `25%` de `G` (se `G < 0`, então `H = G`) |
| `I` | Lucro Liq | `75%` de `G` (ou `G - H`) |
| `J` | P | Status de pagamento (ex.: `NÃO PAGO`) |
| `K` | Pedido | Código / ID do pedido |
| `L` | Situação | Disputas / cancelamentos |
| `M` | Entrega | Nome da transportadora / modalidade de entrega |
| `N` | Margem | `I / E` (em porcentagem `%`) |

---

## 2. Importação — Planilha Shopee (`Income` / aba `Renda`)
- **Filtro obrigatório:** considerar **apenas** as linhas onde a coluna `B` (`Ver`) = **`Sku`** (ignorar linhas `Order`).
- **Mapeamento de colunas (`Renda` → Planilha Base):**
  - `C` (`ID do pedido`) → `K` (`Pedido`)
  - `M` (`Preço do produto`) → `E` (`Preço`)
  - `L` (`Quantia total lançada (R$)`) → `F` (`Recebido`)
  - `AP` (`Nome da Transportadora`) → `M` (`Entrega`)

---

## 3. Cruzamento de SKU (`PROCV` com Planilha de Pedidos/Vendas CSV)
- **Chave de busca:** código do pedido (`K` da planilha base) procurado na coluna `A` (`CÓD. DO PEDIDO`) do CSV de vendas.
- **Retorno:**
  - Coluna `O` (`SKU PRODUTO`) → coluna `D` (`Produto`) da planilha base.
  - Coluna `C` (`LOJA`) → coluna `B` (`Marketplace`) da planilha base.

---

## 4. Regra de Duplicidade (Coluna `A`)
- Verificar se o valor da coluna `K` (`Pedido`) aparece **2 ou mais vezes** na planilha.
- Caso haja duplicidade, marcar **`X` em vermelho** na coluna `A`.

---

## 5. Regras de Cálculo Financeiro

### 5.1. Custo do Produto e Lucro Bruto (`G`)
- Buscar o custo unitário do SKU (`D`) na tabela `S:T`:
  ```excel
  PROCV(D; S:T; 2; 0)
  ```
- Multiplicar o custo unitário pela quantidade de produtos na coluna `C` (`Unid`) e deduzir de `F` (`Recebido`):
  ```excel
  G = F - (C * PROCV(D; S:T; 2; 0))
  ```

### 5.2. Comissão (`H`)
- Se `G < 0`:
  ```excel
  H = G
  ```
- Caso contrário (`G >= 0`):
  ```excel
  H = G * 25%
  ```

### 5.3. Lucro Líquido (`Lucro Liq` — atualmente `I`)
- Sempre calculado como a diferença entre `Lucro Bruto` e `Comissão`:
  ```excel
  Lucro Liq = Lucro Bruto - Comissão
  ```
  - Quando `Lucro Bruto >= 0`: resulta em `75%` do `Lucro Bruto`.
  - Quando `Lucro Bruto < 0` (e `Comissão = Lucro Bruto`): resulta em `0`.

### 5.4. Margem de Lucro (`Margem` — atualmente `N`)
- Margem em porcentagem:
  ```excel
  Margem = Lucro Liq / Preço
  ```

---

## 6. Tela Inicial (Resumo MARKETPLACES) e Hospedagem
- **Visual da tela inicial:** tabela consolidada **MARKETPLACES** com cabeçalho vinho/bordô, linha de `TOTAL` no rodapé e as 14 plataformas com suas cores de identificação nas colunas `Plataforma` e `Margem`:
  - `Facebook` (azul escuro)
  - `Mercado Livre JBC`, `Mercado Livre Jeremias`, `Mercado Livre Izabela` (tons de amarelo)
  - `Shopee JBC`, `Shopee Allyson`, `Shopee Izabela`, `Shopee Jeremias`, `Shopee Johnathan` (vermelho/laranja/marrom/salmão)
  - `Amazon JBC`, `Amazon Allyson`, `Amazon Jeremias` (cinza escuro/azul-marinho/preto)
  - `Magalu JBC`, `Magalu Jeremias` (tons de azul)
- **Colunas da tabela resumo:** `Plataforma | Margem | Faturamento | Descontos | Recebido | Lucro Bruto | Comissão | Lucro Líquido | Qtd`
- **Hospedagem:** GitHub Pages no repositório `https://github.com/allysondeandrade-svg/Financeiro-JBC-ELETRO` (branch `main`), com `git push` a cada nova alteração.


---

## 7. Regras de Importação por Plataforma (Atualizado)

- **Oquesobra (`ExportacaoDeVendasOquesobra`):**
  - Chave: `CÓD. DO PEDIDO` → puxa `SKU PRODUTO` (1ª prioridade de SKU), `LOJA` e `LIQ MKT P.`.
- **UpSeller (`Export_Order...`):**
  - Chave: `Nº de Pedido da Plataforma` → puxa `Método de Envio` (Entrega) e `SKU (Armazém)` (2ª prioridade de SKU).
- **Shopee (Income):**
  - Filtra `Ver = Sku`; `Preço do produto` → Preço, `Quantia total lançada (R$)` → Recebido, `Nome da Transportadora` → Entrega, `ID do pedido` → Pedido.
- **Amazon:**
  - `Custo total do produto` → Preço, `ID do pedido` → Pedido, `Status da transação` → Situação; `Recebido` vem de `LIQ MKT P.` (Oquesobra) + estorno de `Tarifas da Amazon` quando houver `Tipo de transação = Reembolso`; `Entrega` vem do UpSeller.
- **Mercado Livre:**
  - Filtra `DESCRIPTION = payment` e `ITEM_ID` não vazio; `GROSS_AMOUNT` → Preço, `ORDER_ID` → Pedido; `Recebido` vem de `LIQ MKT P.` (Oquesobra); `Entrega` vem do UpSeller; `PRODUCT_SKU` é 3ª prioridade de SKU (marcado com `!` azul se fora da Coluna S).

## 8. Regras de Devoluções e Auditoria (Aba `R`)

- **Shopee Devoluções:** `ID do pedido` (chave), `Status da Devolução / Reembolso`, `Solução para Retorno e Reembolso`, `Motivo da Devolução`.
- **Amazon Reembolsos:** `Tipo de transação = Reembolso` → soma `Tarifas da Amazon` ao `Recebido` negativo e marca como `Aprovada` (`!` amarelo).
- **Mercado Livre Devoluções:** agrupa `claim` + `refund` por `ID do pedido (order_id)`, traduz `Motivo detalhado (reason_detail)` e mapeia para os 4 selos:
  - `Aprovada` → `!` amarelo
  - `Solicitação cancelada pelo comprador` → `👍` roxo
  - `Disputa aprovada` → `👍` verde
  - `Em devolução` → `↩` amarelo
- **Aba `R` (Registros):** registra automaticamente na planilha toda edição manual (`ID`, `Data/Hora` com segundos, `Mês`, `Plataforma`, `Pedido`, `Coluna`, `Dado Anterior`, `Dado Posterior`, `Anotação`) com botão para reaplicar alterações após zerar a planilha.
