// lista com os cards dos animais

import CardAnimal from './CardAnimal.jsx';

function ListaAnimais({ animais }) {
  return (
    <section id="animais" className="py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold text-floresta mb-3">Conheça nossos animais</h2>
          <p className="mb-0">
            Animais fictícios, criados exclusivamente para demonstração acadêmica.
          </p>
        </div>

        <div className="row g-4">
          {/* map gera um card pra cada animal do array */}
          {animais.map((animal) => (
            // 1 card por linha no celular, 2 no tablet e 3 no pc
            <div className="col-12 col-md-6 col-lg-4" key={animal.id}>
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

export default ListaAnimais;
