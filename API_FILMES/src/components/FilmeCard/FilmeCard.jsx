import "./FilmeCard.css";

function FilmeCard({ dados }) {
  return (
    <div className="card">
      {/* Usamos dados["#NOME_DO_CAMPO"] por causa do caractere especial # */}
      <img 
        src={dados["#IMG_POSTER"]} 
        alt={dados["#TITLE"]} 
      />
      <div className="card-info">
        <h3>{dados["#TITLE"]}</h3>
        <p><strong>Ano:</strong> {dados["#YEAR"]}</p>
        <p><strong>Atores:</strong> {dados["#ACTORS"]}</p>
        <a href={dados["#IMDB_URL"]} target="_blank" rel="noreferrer">
          Ver no IMDb
        </a>
      </div>
    </div>
  );
}

export default FilmeCard;