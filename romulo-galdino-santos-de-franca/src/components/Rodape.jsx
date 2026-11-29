// =============================================================
// Rodape.jsx — Identificação do projeto acadêmico
// Componente simples: não recebe props, apenas exibe textos fixos.
// =============================================================

function Rodape() {
  return (
    // footer: elemento semântico de rodapé; text-center centraliza os textos
    <footer className="rodape py-5 text-center">
      <div className="container">
        {/* Nome e slogan do portal */}
        <p className="fw-bold text-white mb-3">AdotaPet — Um novo lar, uma nova história</p>

        {/* Dados do aluno, da disciplina e do curso */}
        <p className="mb-1">Aluno: Rômulo Galdino Santos de Franca</p>
        <p className="mb-1">Disciplina: Linguagem de Programação para Web I</p>
        <p className="mb-3">Curso: Análise e Desenvolvimento de Sistemas — Atividade Avaliativa Final</p>

        {/* Aviso de que os dados são fictícios */}
        <p className="small mb-0">
          Projeto acadêmico. Todos os animais apresentados são fictícios.
        </p>
      </div>
    </footer>
  );
}

// Exporta o componente para ser usado no App.jsx
export default Rodape;
