"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import AlunoCard from "../../components/AlunoCard";

export default function AlunosPage() {
  const [alunos, setAlunos] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/alunos")
      .then((res) => res.json())
      .then((dados) => setAlunos(dados))
      .catch(() => setErro("Não foi possível carregar os alunos. O backend está rodando?"));
  }, []);

  return (
    <main className="container">
      <Link href="/" className="voltar">← Início</Link>
      <h1>Alunos</h1>
      <p className="subtitulo">Dados vindos de GET /alunos</p>

      {erro && <p className="erro">{erro}</p>}
      {!erro && alunos.length === 0 && <p className="aviso">Nenhum aluno cadastrado.</p>}

      <div className="grid">
        {alunos.map((aluno) => (
          <AlunoCard key={aluno.id} nome={aluno.nome} curso={aluno.curso} />
        ))}
      </div>
    </main>
  );
}
