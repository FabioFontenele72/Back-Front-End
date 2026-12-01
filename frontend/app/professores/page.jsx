"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ProfessorCard from "../../components/ProfessorCard";

export default function ProfessoresPage() {
  const [professores, setProfessores] = useState([]);
  const [erro, setErro] = useState("");

  useEffect(() => {
    fetch("http://localhost:3001/professores")
      .then((res) => res.json())
      .then((dados) => setProfessores(dados))
      .catch(() => setErro("Não foi possível carregar os professores. O backend está rodando?"));
  }, []);

  return (
    <main className="container">
      <Link href="/" className="voltar">← Início</Link>
      <h1>Professores</h1>
      <p className="subtitulo">Dados vindos de GET /professores</p>

      {erro && <p className="erro">{erro}</p>}
      {!erro && professores.length === 0 && <p className="aviso">Nenhum professor cadastrado.</p>}

      <div className="grid">
        {professores.map((prof) => (
          <ProfessorCard key={prof.id} nome={prof.nome} area={prof.area} />
        ))}
      </div>
    </main>
  );
}
