export default function ProfessorCard({ nome, area }) {
  return (
    <div className="card">
      <h2>{nome}</h2>
      <p>{area}</p>
    </div>
  );
}
