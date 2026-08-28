import './Estado.css';

function Estado({ sigla, nome, regiao }) {
  return (
    <div className="estado-card">
      <span className="estado-sigla">{sigla}</span>
      <h2>{nome}</h2>
      <p>Região: {regiao}</p>
    </div>
  );
}

export default Estado;
