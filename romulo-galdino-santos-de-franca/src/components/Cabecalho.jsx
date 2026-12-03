// cabeçalho: logo, título e os contadores

// recebe os totais calculados no App
function Cabecalho({ totalAnimais, totalDisponiveis, totalAdotados }) {
  return (
    <header>
      {/* barra do topo */}
      <nav className="navbar barra-topo py-3">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center gap-2 fw-bold text-white" href="#inicio">
            {/* alt vazio pq o nome já tá escrito do lado */}
            <img src="/images/patinha.svg" alt="" width="40" height="40" />
            AdotaPet
          </a>

          {/* slogan some no celular */}
          <span className="text-white small d-none d-md-inline">
            Um novo lar, uma nova história
          </span>
        </div>
      </nav>

      {/* apresentação */}
      <section id="inicio" className="secao-apresentacao py-5">
        <div className="container">
          <div className="row g-4 align-items-center">
            <div className="col-12 col-lg-7">
              <span className="badge bg-white text-floresta border mb-3">
                Adoção responsável no Distrito Federal
              </span>
              <h1 className="display-5 fw-bold text-floresta mb-3">
                Cada animal merece um lar cheio de carinho
              </h1>
              <p className="lead mb-0">
                Conheça os animais do AdotaPet, suas histórias e a situação de cada um.
                Adotar é transformar duas vidas: a do pet e a sua.
              </p>
            </div>

            {/* contadores */}
            <div className="col-12 col-lg-5">
              <div className="row g-3 text-center">
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm border h-100 py-3">
                    <p className="indicador-numero fw-bold text-floresta mb-0">{totalAnimais}</p>
                    <p className="small mb-0">Animais</p>
                  </div>
                </div>

                {/* verde igual a borda dos cards disponíveis */}
                <div className="col-4">
                  <div className="bg-white rounded-4 shadow-sm border border-success h-100 py-3">
                    <p className="indicador-numero fw-bold text-success mb-0">{totalDisponiveis}</p>
                    <p className="small mb-0">Disponíveis</p>
                  </div>
                </div>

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

export default Cabecalho;
