export default function AlunoCard({ nome, curso }) {
  return (
    <div className="card">
      <h2>{nome}</h2>
      <p>{curso}</p>
    </div>
  );
}
