class Usuario {
  constructor(nome, idade, curso) {
    this.id = Date.now();
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
  }
}

class GerenciadorUsuarios {
  constructor() {
    this.usuarios = [];
  }

  adicionar(nome, idade, curso) {
    const usuario = new Usuario(nome, idade, curso);
    this.usuarios.push(usuario);
    return usuario;
  }

  excluir(id) {
    this.usuarios = this.usuarios.filter((usuario) => usuario.id !== id);
  }

  alterar(id, nome, idade, curso) {
    const usuario = this.buscarPorId(id);

    if (!usuario) return null;

    usuario.nome = nome;
    usuario.idade = idade;
    usuario.curso = curso;

    return usuario;
  }

  buscarPorId(id) {
    return this.usuarios.find((usuario) => usuario.id === id);
  }

  listar() {
    return this.usuarios;
  }
}

const gerenciador = new GerenciadorUsuarios();

const form = document.getElementById("form-usuario");
const inputNome = document.getElementById("nome");
const inputIdade = document.getElementById("idade");
const inputCurso = document.getElementById("curso");
const btnListar = document.getElementById("btn-listar");
const btnAdicionar = document.getElementById("btn-adicionar");
const listaUsuarios = document.getElementById("lista-usuarios");

let idEmEdicao = null;

function renderizarUsuarios() {
  listaUsuarios.innerHTML = "";

  const usuarios = gerenciador.listar();

  if (usuarios.length === 0) {
    listaUsuarios.innerHTML = "<li class='vazio'>Nenhum usuário cadastrado</li>";
    return;
  }

  usuarios.forEach((usuario) => {
    const item = document.createElement("li");
    item.innerHTML = `
      <span>${usuario.nome} — ${usuario.idade} anos — ${usuario.curso}</span>
      <div class="acoes">
        <button data-acao="editar" data-id="${usuario.id}">Editar</button>
        <button data-acao="excluir" data-id="${usuario.id}">Excluir</button>
      </div>
    `;
    listaUsuarios.appendChild(item);
  });
}

function entrarModoEdicao(usuario) {
  idEmEdicao = usuario.id;
  inputNome.value = usuario.nome;
  inputIdade.value = usuario.idade;
  inputCurso.value = usuario.curso;
  btnAdicionar.textContent = "Salvar Alteração";
  inputNome.focus();
}

function sairModoEdicao() {
  idEmEdicao = null;
  btnAdicionar.textContent = "Adicionar Usuário";
  form.reset();
}

form.addEventListener("submit", (evento) => {
  evento.preventDefault();

  if (idEmEdicao !== null) {
    gerenciador.alterar(idEmEdicao, inputNome.value, inputIdade.value, inputCurso.value);
  } else {
    gerenciador.adicionar(inputNome.value, inputIdade.value, inputCurso.value);
  }

  sairModoEdicao();
  renderizarUsuarios();
});

btnListar.addEventListener("click", renderizarUsuarios);

listaUsuarios.addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");

  if (!botao) return;

  const id = Number(botao.dataset.id);

  if (botao.dataset.acao === "excluir") {
    gerenciador.excluir(id);

    if (idEmEdicao === id) sairModoEdicao();

    renderizarUsuarios();
  }

  if (botao.dataset.acao === "editar") {
    const usuario = gerenciador.buscarPorId(id);
    if (usuario) entrarModoEdicao(usuario);
  }
});
