// =============================================================
// CardAnimal.jsx — Card reutilizável de um animal
// O mesmo componente serve para todos os animais; o que muda são as props.
// =============================================================

// Desestruturação: retira cada informação do objeto props em variáveis separadas
function CardAnimal({ nome, especie, idade, porte, localizacao, disponivel, imagem, descricao }) {
  // Variáveis que vão guardar o texto e as classes conforme a situação de adoção
  let textoBadge;
  let classeBadge;
  let classeBorda;

  // ---------- Renderização condicional com if/else ----------
  if (disponivel) {
    // Se disponivel for true: badge verde e borda verde
    textoBadge = 'Disponível para adoção';
    classeBadge = 'badge text-bg-success';
    classeBorda = 'border-success';
  } else {
    // Se disponivel for false: badge cinza, borda cinza e imagem esmaecida
    textoBadge = 'Adotado';
    classeBadge = 'badge text-bg-secondary';
    classeBorda = 'border-secondary card-adotado';
  }

  return (
    // article: conteúdo independente (cada card é um animal)
    // h-100: o card ocupa toda a altura da coluna, deixando todos do mesmo tamanho
    // border border-2 + classeBorda: borda de 2px com a cor definida no if/else
    // A template string `...${}` junta as classes fixas com a classe variável
    <article className={`card h-100 w-100 shadow-sm rounded-4 border border-2 overflow-hidden ${classeBorda}`}>
      {/* Imagem do animal; o alt descreve a imagem para leitores de tela */}
      <img
        src={imagem}
        className="card-img-top imagem-animal"
        alt={`Ilustração de ${nome}, ${especie.toLowerCase()} de porte ${porte.toLowerCase()}`}
      />

      {/* d-flex + flex-column: organiza o conteúdo do card em coluna */}
      <div className="card-body d-flex flex-column">
        {/* Badge com texto e cor definidos pelo if/else */}
        <span className={`${classeBadge} align-self-start mb-3`}>{textoBadge}</span>

        {/* Nome e descrição recebidos por props */}
        <h3 className="card-title h4 fw-bold text-floresta">{nome}</h3>
        <p className="card-text">{descricao}</p>

        {/* Lista de características; mt-auto empurra a lista para o final do card */}
        <ul className="list-unstyled small mt-auto mb-0 border-top pt-3">
          <li><strong>Espécie:</strong> {especie}</li>
          <li><strong>Idade:</strong> {idade}</li>
          <li><strong>Porte:</strong> {porte}</li>
          <li><strong>Localização:</strong> {localizacao}</li>
        </ul>
      </div>
    </article>
  );
}

// Exporta o componente para ser usado no ListaAnimais.jsx
export default CardAnimal;
