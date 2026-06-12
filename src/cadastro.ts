interface Pessoa {
  id: number;
  nome: string;
  email: string;
  idade?: number; // opcional: nem todo cadastro informa
}

const pessoas: Pessoa[] = [];

let proximoId: number = 1;

function adicionarPessoa(nome: string, email: string, idade?: number): Pessoa {
  const nova: Pessoa = {
    id: proximoId,
    nome: nome,
    email: email,
    idade: idade,
  };
  pessoas.push(nova);
  proximoId = proximoId + 1;
  return nova;
}

function buscarPorNome(nome: string): Pessoa | undefined {
  return pessoas.find(function (p) {
    return p.nome.toLowerCase() === nome.toLowerCase();
  });
}

function listarPessoas(): void {
  console.log("=== Cadastro (" + pessoas.length + " pessoas) ===");
  pessoas.forEach(function (p) {
    console.log(p.id + " - " + p.nome + " (" + p.email + ")");
  });
}

adicionarPessoa("Shalana", "shalana@email.com", 25);
adicionarPessoa("Ana", "ana@email.com");

listarPessoas();

const achada = buscarPorNome("shalana");
if (achada) {
  console.log("Encontrada: " + achada.nome);
} else {
  console.log("Ninguém com esse nome.");
}
