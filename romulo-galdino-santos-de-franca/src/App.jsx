// componente principal, junta as partes da página

import Cabecalho from './components/Cabecalho.jsx';
import ListaAnimais from './components/ListaAnimais.jsx';
import Rodape from './components/Rodape.jsx';

import animais from './dados/animais.js';

import './App.css';

function App() {
  // números que aparecem no cabeçalho
  const totalAnimais = animais.length;

  // filter pega só os que estão com disponivel = true
  const totalDisponiveis = animais.filter((animal) => animal.disponivel).length;

  // quem não tá disponível já foi adotado
  const totalAdotados = totalAnimais - totalDisponiveis;

  return (
    // fragment pra não precisar de uma div a mais
    <>
      {/* passa os totais pro cabeçalho via props */}
      <Cabecalho
        totalAnimais={totalAnimais}
        totalDisponiveis={totalDisponiveis}
        totalAdotados={totalAdotados}
      />

      <main>
        <ListaAnimais animais={animais} />

        {/* seção de adoção responsável */}
        <section id="adocao-responsavel" className="secao-conscientizacao py-5">
          <div className="container">
            <div className="row justify-content-center">
              {/* 12 colunas no celular, 10 no pc */}
              <div className="col-12 col-lg-10">
                <div className="bg-white rounded-4 shadow-sm border p-4 p-md-5">
                  <h2 className="fw-bold text-floresta mb-3">Adotar é um compromisso de amor</h2>
                  <p className="mb-4">
                    Antes de adotar, converse com todos da casa e reflita sobre o tempo,
                    o espaço e os cuidados que o novo integrante da família vai precisar.
                  </p>

                  {/* dicas: uma embaixo da outra no celular, lado a lado do tablet pra cima */}
                  <div className="row g-4">
                    <div className="col-12 col-md-4">
                      <h3 className="h6 fw-bold">Saúde em dia</h3>
                      <p className="mb-0 small">
                        Vacinação, vermifugação e castração protegem o animal e evitam o abandono.
                      </p>
                    </div>
                    <div className="col-12 col-md-4">
                      <h3 className="h6 fw-bold">Tempo e paciência</h3>
                      <p className="mb-0 small">
                        A adaptação ao novo lar pode levar semanas. Respeite o ritmo do seu pet.
                      </p>
                    </div>
                    <div className="col-12 col-md-4">
                      <h3 className="h6 fw-bold">Para a vida toda</h3>
                      <p className="mb-0 small">
                        Cães e gatos podem viver mais de 15 anos. Adote pensando no futuro.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Rodape />
    </>
  );
}

export default App;
