// =============================================================
// ListaAnimais.jsx — Percorre o array e organiza o grid de cards
// =============================================================

// Importa o componente que será repetido para cada animal
import CardAnimal from './CardAnimal.jsx';

// Recebe o array de animais por props, usando desestruturação ({ animais })
function ListaAnimais({ animais }) {
  return (
    // section com id "animais": seção principal com os seis animais
    <section id="animais" className="py-5">
      <div className="container">
        {/* Título e subtítulo centralizados */}
        <div className="text-center mb-5">
          <h2 className="fw-bold text-floresta mb-3">Conheça nossos animais</h2>
          <p className="mb-0">
            Animais fictícios, criados exclusivamente para demonstração acadêmica.
          </p>
        </div>

        {/* row: linha do grid do Bootstrap; g-4: espaçamento entre os cards */}
        <div className="row g-4">
          {/*
            map(): percorre o array e, para cada objeto "animal",
            retorna um bloco de JSX. Assim os seis cards são criados
            automaticamente, sem repetir código manualmente.
          */}
          {animais.map((animal) => (
            // key: identificador único exigido pelo React em listas (usamos o id)
            // col-12: 1 card por linha no celular
            // col-md-6: 2 cards por linha no tablet
            // col-lg-4: 3 cards por linha no computador
            <div className="col-12 col-md-6 col-lg-4" key={animal.id}>
              {/* Envia cada informação do animal para o CardAnimal por props */}
              <CardAnimal
                nome={animal.nome}
                especie={animal.especie}
                idade={animal.idade}
                porte={animal.porte}
                localizacao={animal.localizacao}
                disponivel={animal.disponivel}
                imagem={animal.imagem}
                descricao={animal.descricao}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Exporta o componente para ser usado no App.jsx
export default ListaAnimais;
