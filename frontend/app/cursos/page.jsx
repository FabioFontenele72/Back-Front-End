"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import CursoCard from "../../components/CursoCard";

export default function CursosPage() {
  const [cursos, setCursos] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/cursos")
      .then((res) => res.json())
      .then((dados) => setCursos(dados))
      .catch(() => setErro("Não foi possível carregar os cursos. O backend está rodando?"));
  }, []);

  return (
    <main className="container">
      <Link href="/" className="voltar">← Início</Link>
      <h1>Cursos</h1>
      <p className="subtitulo">Dados vindos de GET /cursos</p>

      {erro && <p className="erro">{erro}</p>}
      {!erro && cursos.length === 0 && <p className="aviso">Nenhum curso cadastrado.</p>}

      <div className="grid">
        {cursos.map((curso) => (
          <CursoCard key={curso.id} nome={curso.nome} duracao={curso.duracao} />
        ))}
      </div>
    </main>
  );
}
