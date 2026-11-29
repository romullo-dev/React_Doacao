// =============================================================
// App.jsx — Componente principal da aplicação
// Importa os demais componentes e define a ordem em que aparecem na página.
// =============================================================

// Importação dos componentes criados na pasta "components"
import Cabecalho from './components/Cabecalho.jsx';
import ListaAnimais from './components/ListaAnimais.jsx';
import Rodape from './components/Rodape.jsx';

// Importação do array de objetos com os dados dos animais
import animais from './dados/animais.js';

// Importação dos pequenos ajustes visuais em CSS
import './App.css';

// Função tradicional que define o componente App
function App() {
  // ---------- Indicadores calculados a partir do array ----------

  // length: retorna a quantidade total de objetos do array (6)
  const totalAnimais = animais.length;

  // filter(): cria um novo array apenas com os animais em que disponivel é true;
  // o length desse novo array informa quantos estão disponíveis
  const totalDisponiveis = animais.filter((animal) => animal.disponivel).length;

  // Os adotados são o total menos os disponíveis
  const totalAdotados = totalAnimais - totalDisponiveis;

  // ---------- Estrutura da página (JSX) ----------
  return (
    // Fragment (<> </>): agrupa os elementos sem criar uma div extra no HTML
    <>
      {/* Cabeçalho: recebe os três indicadores por props */}
      <Cabecalho
        totalAnimais={totalAnimais}
        totalDisponiveis={totalDisponiveis}
        totalAdotados={totalAdotados}
      />

      {/* main: conteúdo principal da página (HTML semântico) */}
      <main>
        {/* Lista de animais: recebe o array completo pela prop "animais" */}
        <ListaAnimais animais={animais} />

        {/* Seção de conscientização sobre adoção responsável */}
        <section id="adocao-responsavel" className="secao-conscientizacao py-5">
          {/* container: centraliza o conteúdo e limita a largura */}
          <div className="container">
            {/* justify-content-center: centraliza a coluna dentro da linha */}
            <div className="row justify-content-center">
              {/* Ocupa 12 colunas no celular e 10 no computador */}
              <div className="col-12 col-lg-10">
                {/* Caixa branca com cantos arredondados, sombra leve e borda */}
                <div className="bg-white rounded-4 shadow-sm border p-4 p-md-5">
                  <h2 className="fw-bold text-floresta mb-3">Adotar é um compromisso de amor</h2>
                  <p className="mb-4">
                    Antes de adotar, converse com todos da casa e reflita sobre o tempo,
                    o espaço e os cuidados que o novo integrante da família vai precisar.
                  </p>

                  {/* Três dicas lado a lado no tablet/computador e empilhadas no celular */}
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

      {/* Rodapé com a identificação do projeto acadêmico */}
      <Rodape />
    </>
  );
}

// Exporta o componente para que o main.jsx possa importá-lo
export default App;
