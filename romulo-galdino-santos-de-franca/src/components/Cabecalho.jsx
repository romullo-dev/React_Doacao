// =============================================================
// Cabecalho.jsx — Identidade visual e apresentação do portal
// Mostra a marca AdotaPet, um título acolhedor e os indicadores.
// =============================================================

// Recebe os indicadores (calculados no App) por props.
// A desestruturação { totalAnimais, ... } retira cada valor do objeto props.
function Cabecalho({ totalAnimais, totalDisponiveis, totalAdotados }) {
  return (
    // header: elemento semântico que representa o cabeçalho da página
    <header>
      {/* ---------- Barra superior com a marca ---------- */}
      <nav className="navbar barra-topo py-3">
        <div className="container">
          {/* Logotipo + nome. O link leva ao início da página (#inicio) */}
          <a className="navbar-brand d-flex align-items-center gap-2 fw-bold text-white" href="#inicio">
            {/* alt vazio: a imagem é decorativa, pois o nome "AdotaPet" já está escrito ao lado */}
            <img src="/images/patinha.svg" alt="" width="40" height="40" />
            AdotaPet
          </a>

          {/* Slogan: d-none esconde no celular e d-md-inline mostra a partir do tablet */}
          <span className="text-white small d-none d-md-inline">
            Um novo lar, uma nova história
          </span>
        </div>
      </nav>

      {/* ---------- Seção de apresentação ---------- */}
      <section id="inicio" className="secao-apresentacao py-5">
        <div className="container">
          {/* align-items-center: alinha verticalmente o texto e os indicadores */}
          <div className="row g-4 align-items-center">
            {/* Coluna do texto: largura total no celular e 7 de 12 colunas no computador */}
            <div className="col-12 col-lg-7">
              <span className="badge bg-white text-floresta border mb-3">
                Adoção responsável no Distrito Federal
              </span>
              {/* display-5: título grande do Bootstrap */}
              <h1 className="display-5 fw-bold text-floresta mb-3">
                Cada animal merece um lar cheio de carinho
              </h1>
              {/* lead: parágrafo de destaque com fonte um pouco maior */}
              <p className="lead mb-0">
                Conheça os animais do AdotaPet, suas histórias e a situação de cada um.
                Adotar é transformar duas vidas: a do pet e a sua.
              </p>
            </div>

            {/* Coluna dos indicadores: 5 de 12 colunas no computador */}
            <div className="col-12 col-lg-5">
              {/* Três caixas lado a lado (col-4 = um terço da linha cada) */}
              <div className="row g-3 text-center">
                {/* Indicador 1: total de animais (valor vindo da prop totalAnimais) */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm border h-100 py-3">
                    <p className="indicador-numero fw-bold text-floresta mb-0">{totalAnimais}</p>
                    <p className="small mb-0">Animais</p>
                  </div>
                </div>

                {/* Indicador 2: disponíveis (borda verde para combinar com os cards) */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm border border-success h-100 py-3">
                    <p className="indicador-numero fw-bold text-success mb-0">{totalDisponiveis}</p>
                    <p className="small mb-0">Disponíveis</p>
                  </div>
                </div>

                {/* Indicador 3: adotados (cor cinza, igual à badge "Adotado") */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm border h-100 py-3">
                    <p className="indicador-numero fw-bold text-secondary mb-0">{totalAdotados}</p>
                    <p className="small mb-0">Adotados</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </header>
  );
}

// Exporta o componente para ser usado no App.jsx
export default Cabecalho;
