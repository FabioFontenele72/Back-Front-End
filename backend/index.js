import express from "express";
import cors from "cors";

const app = express();
const PORT = 3001;

app.use(cors());          
app.use(express.json());  

// DADOS (arrays em memória)
const alunos = [
  { id: 1, nome: "Heloá", curso: "SI" },
  { id: 2, nome: "Pablo", curso: "ADS" },
];
let proximoIdAluno = 3;

const cursos = [
  { id: 1, nome: "SI", duracao: "4 anos" },
  { id: 2, nome: "ADS", duracao: "2,5 anos" },
];
let proximoIdCurso = 3;

const professores = [
  { id: 1, nome: "Ronaldo", area: "Codigo Alta Performance" },
  { id: 2, nome: "Larissa", area: "Maturidade de Software" },
];
let proximoIdProfessor = 3;

function lerId(req) {
  const id = Number(req.params.id);
  return Number.isInteger(id) && id > 0 ? id : null;
}

app.get("/", (req, res) => {
  res.send("API do Sistema Acadêmico");
});

// ALUNOS - CRUD

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

// ID
app.get("/alunos/:id", (req, res) => {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const aluno = alunos.find((a) => a.id === id);
  if (!aluno) {
    return res.status(404).json({ mensagem: "Aluno não encontrado" });
  }

  res.status(200).json(aluno);
});

// POST
app.post("/alunos", (req, res) => {
  const { nome, curso } = req.body;
  if (!nome || !curso) {
    return res.status(400).json({ mensagem: "Informe nome e curso" });
  }

  const aluno = { id: proximoIdAluno++, nome, curso };
  alunos.push(aluno);
  res.status(201).json(aluno);
});

// PUT
app.put("/alunos/:id", (req, res) => {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const aluno = alunos.find((a) => a.id === id);
  if (!aluno) {
    return res.status(404).json({ mensagem: "Aluno não encontrado" });
  }

  const { nome, curso } = req.body;
  if (!nome || !curso) {
    return res.status(400).json({ mensagem: "Informe nome e curso" });
  }

  aluno.nome = nome;
  aluno.curso = curso;
  res.status(200).json(aluno);
});

// DELETE
app.delete("/alunos/:id", (req, res) => {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const indice = alunos.findIndex((a) => a.id === id);
  if (indice === -1) {
    return res.status(404).json({ mensagem: "Aluno não encontrado" });
  }

  alunos.splice(indice, 1);
  res.status(200).json({ mensagem: "Aluno excluído com sucesso" });
});

// CURSOS - get e post
app.get("/cursos", (req, res) => {
  res.json(cursos);
});

app.get("/cursos/:id", (req, res) => {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const curso = cursos.find((c) => c.id === id);
  if (!curso) {
    return res.status(404).json({ mensagem: "Curso não encontrado" });
  }

  res.status(200).json(curso);
});

app.post("/cursos", (req, res) => {
  const { nome, duracao } = req.body;
  if (!nome || !duracao) {
    return res.status(400).json({ mensagem: "Informe nome e duracao" });
  }

  const curso = { id: proximoIdCurso++, nome, duracao };
  cursos.push(curso);
  res.status(201).json(curso);
});

// PROFESSORES - get e post
app.get("/professores", (req, res) => {
  res.json(professores);
});

app.get("/professores/:id", (req, res) => {
  const id = lerId(req);
  if (id === null) {
    return res.status(400).json({ mensagem: "ID inválido" });
  }

  const professor = professores.find((p) => p.id === id);
  if (!professor) {
    return res.status(404).json({ mensagem: "Professor não encontrado" });
  }

  res.status(200).json(professor);
});

app.post("/professores", (req, res) => {
  const { nome, area } = req.body;
  if (!nome || !area) {
    return res.status(400).json({ mensagem: "Informe nome e area" });
  }

  const professor = { id: proximoIdProfessor++, nome, area };
  professores.push(professor);
  res.status(201).json(professor);
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
