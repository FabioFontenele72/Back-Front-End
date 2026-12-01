export default function CursoCard({ nome, duracao }) {
  return (
    <div className="card">
      <h2>{nome}</h2>
      <p>Duração: {duracao}</p>
    </div>
  );
}
