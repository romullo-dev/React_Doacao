// card de um animal, usado pra todos (só mudam as props)

function CardAnimal({ nome, especie, idade, porte, localizacao, disponivel, imagem, descricao }) {
  let textoBadge;
  let classeBadge;
  let classeBorda;

  // muda o visual dependendo se já foi adotado ou não
  if (disponivel) {
    textoBadge = 'Disponível para adoção';
    classeBadge = 'badge text-bg-success';
    classeBorda = 'border-success';
  } else {
    // card-adotado deixa a imagem meio cinza (ver App.css)
    textoBadge = 'Adotado';
    classeBadge = 'badge text-bg-secondary';
    classeBorda = 'border-secondary card-adotado';
  }

  return (
    // h-100 pra todos os cards ficarem da mesma altura
    <article className={`card h-100 w-100 shadow-sm rounded-4 border border-2 overflow-hidden ${classeBorda}`}>
      <img
        src={imagem}
        className="card-img-top imagem-animal"
        alt={`Ilustração de ${nome}, ${especie.toLowerCase()} de porte ${porte.toLowerCase()}`}
      />

      <div className="card-body d-flex flex-column">
        <span className={`${classeBadge} align-self-start mb-3`}>{textoBadge}</span>

        <h3 className="card-title h4 fw-bold text-floresta">{nome}</h3>
        <p className="card-text">{descricao}</p>

        {/* mt-auto joga a lista pro fim do card */}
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

export default CardAnimal;
