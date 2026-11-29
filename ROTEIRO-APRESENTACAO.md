# Roteiro de apresentação — AdotaPet (4 a 6 minutos)

> Guia de estudo. Use os tópicos como apoio e explique com suas próprias palavras.
> Antes de gravar: rode `npm run dev`, abra `http://localhost:5173` no Google Chrome e deixe o VS Code aberto na pasta do projeto.

---

## 1. Apresentação (≈ 20 s)

- Diga seu nome: **Rômulo Galdino Santos de Franca**.
- Tema: **Tema 9 — Portal de adoção de animais**, chamado **AdotaPet — Um novo lar, uma nova história**.
- Arquivo entregue: **romulo-galdino-santos-de-franca.zip**.

## 2. Demonstração no Google Chrome (≈ 40 s)

- Mostre o cabeçalho com a marca e o título de apresentação.
- Aponte os **indicadores**: 6 animais, 4 disponíveis e 2 adotados. *Eles não estão digitados: são calculados a partir do array.*
- Role pelos cards e compare um **disponível** (Bento: badge verde, borda verde) com um **adotado** (Thor: badge cinza, borda cinza).
- Mostre a seção de adoção responsável e o rodapé com seus dados.

## 3. Responsividade (≈ 30 s)

- Abra o DevTools (`F12`) → ícone de celular/tablet (`Ctrl + Shift + M`).
- Celular (ex.: iPhone): **1 card por linha**.
- Tablet (ex.: iPad): **2 cards por linha**.
- Volte ao computador: **3 cards por linha**.
- Frase-chave: *"Quem faz isso é o grid do Bootstrap com `col-12 col-md-6 col-lg-4`."*

## 4. Estrutura de arquivos (≈ 25 s)

- `src/components`: os quatro componentes — **Cabecalho, ListaAnimais, CardAnimal e Rodape**.
- `src/dados/animais.js`: o array com os dados.
- `App.jsx`: junta tudo. `main.jsx`: ponto de entrada, onde o Bootstrap é importado.
- `public/images`: as imagens locais dos animais.

## 5. Array de objetos (≈ 25 s) — `src/dados/animais.js`

- É uma lista (`[ ]`) com seis objetos (`{ }`); cada objeto é um animal.
- Campos: `id`, `nome`, `especie`, `idade`, `porte`, `localizacao`, `disponivel`, e também `imagem` e `descricao`.
- `disponivel` é **true** ou **false**: é ele que decide a situação do card.
- No `App.jsx`, mostre `animais.filter(...)`: é assim que os indicadores são contados.

## 6. map() e key (≈ 30 s) — `ListaAnimais.jsx`

- O `map()` percorre o array e, para cada animal, devolve um `CardAnimal`.
- Por isso não escrevi seis cards manualmente: se eu adicionar um sétimo animal no array, o card aparece sozinho.
- `key={animal.id}`: o React exige uma chave única em listas para identificar cada item; o `id` é único.

## 7. Props (≈ 30 s)

- Props são informações que o componente **pai** envia para o **filho**, como atributos de HTML.
- `App` → `ListaAnimais`: envia o array (`animais={animais}`).
- `ListaAnimais` → `CardAnimal`: envia `nome`, `especie`, `idade`... de cada animal.
- `App` → `Cabecalho`: envia os indicadores.
- No `CardAnimal`, as props são recebidas com **desestruturação**: `function CardAnimal({ nome, especie, ... })`.

## 8. Condição if/else (≈ 35 s) — `CardAnimal.jsx`

- Mostre as três variáveis: `textoBadge`, `classeBadge` e `classeBorda`.
- **Se** `disponivel` for true → "Disponível para adoção", `text-bg-success`, borda verde.
- **Senão** → "Adotado", `text-bg-secondary`, borda cinza e imagem acinzentada.
- Depois, essas variáveis são usadas no JSX: a condição muda o **texto** e a **aparência**.

## 9. Classes do Bootstrap (≈ 35 s)

- Grid: `container`, `row`, `g-4`, `col-12 col-md-6 col-lg-4`.
- Card: `card`, `card-img-top`, `card-body`, `card-title`, `card-text`.
- Visual: `shadow-sm`, `rounded-4`, `border`, `badge`.
- Alinhamento: `h-100` deixa todos os cards da mesma altura; `d-flex flex-column` + `mt-auto` mantém as características no rodapé do card.
- Mencione que o Bootstrap foi importado no `main.jsx`.

## 10. Personalização visual (≈ 25 s)

- Paleta: verde-floresta, verde suave, bege, terracota, branco e cinza escuro, escolhida para transmitir **acolhimento e confiança**.
- As cores ficam em variáveis no `index.css`; o `App.css` tem só pequenos ajustes, pois o layout é todo do Bootstrap.
- As imagens são ilustrações SVG locais, todas na mesma proporção, sem risco de link quebrado.

## 11. Dificuldade ou aprendizado (≈ 30 s)

> Preencha com uma experiência **real** sua. Exemplos de perguntas para se guiar:
> - Qual parte foi mais difícil de entender (map, props, if/else, grid)?
> - Algo deu erro e como você resolveu?
> - O que você aprendeu que vai usar nos próximos projetos?

Minha dificuldade/aprendizado: ______________________________________________

______________________________________________________________________

## Encerramento (≈ 10 s)

- "Esse foi o AdotaPet. Obrigado!"

---

### Perguntas que o professor pode fazer (para estudar)

- **Por que usar `key`?** Para o React identificar cada item da lista ao atualizar a tela.
- **Qual a diferença entre o array e as props?** O array guarda os dados; as props são o meio de enviar esses dados entre componentes.
- **O que aconteceria se `disponivel` do Bento virasse `false`?** O card dele mudaria para "Adotado" com borda cinza, e os indicadores passariam para 3 disponíveis e 3 adotados.
- **Por que `export default`?** Para que o componente possa ser importado em outro arquivo.
