import Link from "next/link";

export default function Home() {
  return (
    <main className="container">
      <h1>Sistema Acadêmico</h1>
      <p className="subtitulo">Escolha o que deseja visualizar.</p>

      <div className="grid">
        <Link href="/alunos" className="card">
          <h2>Alunos</h2>
          <p>Visualizar</p>
        </Link>
        <Link href="/cursos" className="card">
          <h2>Cursos</h2>
          <p>Visualizar</p>
        </Link>
        <Link href="/professores" className="card">
          <h2>Professores</h2>
          <p>Visualizar</p>
        </Link>
      </div>
    </main>
  );
}
