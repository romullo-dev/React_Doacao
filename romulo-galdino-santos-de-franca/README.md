# AdotaPet — Um novo lar, uma nova história

Portal estático de adoção de animais desenvolvido em React como **Atividade Avaliativa Final** da disciplina **Linguagem de Programação para Web I** do curso de **Análise e Desenvolvimento de Sistemas**.

- **Aluno:** Rômulo Galdino Santos de Franca
- **Tema 9:** Portal de adoção de animais
- **Arquivo de entrega:** `romulo-galdino-santos-de-franca.zip`

## Descrição do projeto

O AdotaPet apresenta seis animais fictícios com suas características (espécie, idade, porte e localização) e a situação de cada um: **disponível para adoção** ou **adotado**. A página contém:

- cabeçalho com a identidade visual AdotaPet;
- seção de apresentação com indicadores (total, disponíveis e adotados) calculados a partir do array;
- grid responsivo com os cards dos animais;
- seção de conscientização sobre adoção responsável;
- rodapé com a identificação do aluno e da disciplina.

> Todos os animais são fictícios e foram criados exclusivamente para demonstração acadêmica. As imagens são ilustrações SVG locais criadas para o projeto, o que evita imagens quebradas e problemas de licença.

## Tecnologias utilizadas

- React 19 (componentes, JSX e props)
- JavaScript
- Vite 7 (ambiente de desenvolvimento e build)
- Bootstrap 5.3.8 (layout, grid responsivo e componentes visuais)
- HTML5 semântico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- CSS próprio apenas para pequenos ajustes (cores da identidade visual)

## Estrutura de arquivos

```
romulo-galdino-santos-de-franca/
├── public/
│   └── images/            # ilustrações dos animais e logotipo (SVG)
├── src/
│   ├── components/
│   │   ├── Cabecalho.jsx  # marca, apresentação e indicadores
│   │   ├── ListaAnimais.jsx # percorre o array com map() e monta o grid
│   │   ├── CardAnimal.jsx # card reutilizável com if/else
│   │   └── Rodape.jsx     # identificação acadêmica
│   ├── dados/
│   │   └── animais.js     # array com os seis animais
│   ├── App.jsx            # componente principal
│   ├── App.css            # ajustes visuais
│   ├── index.css          # cores e estilos globais
│   └── main.jsx           # ponto de entrada + importação do Bootstrap
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Instalação e execução

Pré-requisito: Node.js 20.19 ou superior.

```bash
npm install      # instala as dependências
npm run dev      # inicia o servidor de desenvolvimento (http://localhost:5173)
npm run build    # gera a versão de produção na pasta dist
```

## Componentes

| Componente | Função |
|---|---|
| `App` | Importa os dados e os demais componentes, calcula os indicadores e organiza a página. |
| `Cabecalho` | Exibe a marca AdotaPet, o título de apresentação e os indicadores recebidos por props. |
| `ListaAnimais` | Recebe o array por props, percorre-o com `map()` e monta o grid responsivo. |
| `CardAnimal` | Card reutilizável que recebe os dados de um animal por props e aplica a renderização condicional. |
| `Rodape` | Exibe aluno, disciplina, curso e o aviso de dados fictícios. |

## Array, map(), key e props

**Array de objetos** — em `src/dados/animais.js`, cada objeto representa um animal com os campos `id`, `nome`, `especie`, `idade`, `porte`, `localizacao`, `disponivel`, `imagem` e `descricao`.

**map()** — em `ListaAnimais.jsx`, o método `map()` percorre o array e retorna um `CardAnimal` para cada animal. Assim os seis cards são criados automaticamente, sem repetir código.

**key** — cada elemento criado pelo `map()` recebe `key={animal.id}`. A key é um identificador único que o React usa para controlar os itens de uma lista.

**props** — são as informações que um componente pai envia para um componente filho, como atributos de uma tag:

```jsx
<CardAnimal nome={animal.nome} especie={animal.especie} disponivel={animal.disponivel} ... />
```

No `CardAnimal`, as props são recebidas com **desestruturação**:

```jsx
function CardAnimal({ nome, especie, idade, porte, localizacao, disponivel, imagem, descricao }) { ... }
```

## Renderização condicional

Em `CardAnimal.jsx`, uma estrutura `if/else` verifica a propriedade `disponivel`:

```jsx
if (disponivel) {
  textoBadge = 'Disponível para adoção';
  classeBadge = 'badge text-bg-success';
  classeBorda = 'border-success';
} else {
  textoBadge = 'Adotado';
  classeBadge = 'badge text-bg-secondary';
  classeBorda = 'border-secondary card-adotado';
}
```

- **Disponível (`true`):** badge verde "Disponível para adoção" e borda verde no card.
- **Adotado (`false`):** badge cinza "Adotado", borda cinza e imagem levemente acinzentada.

A condição altera o **texto** e a **aparência** do card.

## Principais classes do Bootstrap

| Classe | Uso no projeto |
|---|---|
| `container` | Centraliza e limita a largura do conteúdo. |
| `row`, `g-4` | Linha do grid com espaçamento entre as colunas. |
| `col-12 col-md-6 col-lg-4` | 1 card no celular, 2 no tablet e 3 no computador. |
| `card`, `card-body`, `card-img-top`, `card-title`, `card-text` | Estrutura dos cards dos animais. |
| `badge`, `text-bg-success`, `text-bg-secondary` | Etiqueta de situação de adoção. |
| `border`, `border-2`, `border-success`, `border-secondary` | Borda colorida conforme a situação. |
| `shadow-sm`, `rounded-4` | Sombra leve e cantos arredondados. |
| `h-100`, `w-100` | Cards com a mesma altura e largura total da coluna. |
| `d-flex`, `flex-column`, `mt-auto` | Mantém as características sempre no final do card. |
| `py-5`, `mb-3`, `p-4` | Espaçamentos internos e externos. |
| `fw-bold`, `text-center`, `display-5`, `lead`, `small` | Tipografia. |
| `navbar`, `d-none d-md-inline` | Barra superior e slogan visível a partir do tablet. |

## Identidade visual

| Cor | Código | Uso |
|---|---|---|
| Verde-floresta | `#245B45` | Barra superior e títulos |
| Verde suave | `#DDECE3` | Fundos de destaque |
| Bege claro | `#F8F5EF` | Fundo da página |
| Terracota | `#D88C60` | Detalhe decorativo |
| Branco | `#FFFFFF` | Cards e caixas |
| Cinza escuro | `#26332D` | Texto e rodapé |
