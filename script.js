let itens = JSON.parse(localStorage.getItem('listaCompras')) || [];

const formItem = document.getElementById('form-item');
const inputItem = document.getElementById('novo-item');
const listaCompras = document.getElementById('lista-compras');

function salvarNoLocalStorage() {
  localStorage.setItem('listaCompras', JSON.stringify(itens));
}

function renderizarLista() {
  listaCompras.innerHTML = '';

  itens.forEach(item => {
    const li = document.createElement('li');
    li.className = 'compra-item';

    const span = document.createElement('span');
    span.className = 'texto-item';
    span.textContent = item.nome;

    const btnExcluir = document.createElement('button');
    btnExcluir.className = 'btn-excluir';
    btnExcluir.textContent = 'Remover';
    btnExcluir.addEventListener('click', () => {
      removerItem(item.id, li);
    });

    li.appendChild(span);
    li.appendChild(btnExcluir);
    listaCompras.appendChild(li);
  });
}

formItem.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = inputItem.value.trim();
  if (!nome) return;

  itens.push({
    id: Date.now(),
    nome: nome
  });

  salvarNoLocalStorage();
  renderizarLista();
  inputItem.value = '';
});

function removerItem(id, elementoLi) {
  elementoLi.classList.add('removendo');

  setTimeout(() => {
    itens = itens.filter(i => i.id !== id);
    salvarNoLocalStorage();
    renderizarLista();
  }, 200);
}

renderizarLista();