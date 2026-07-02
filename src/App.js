import { useEffect, useState } from "react";
import './App.css';
import ProdutoForm from './components/ProdutoForm/ProdutoForm'; 
import ListaProdutos from './components/ProdutoForm/ListaProdutos';

function App() {
  const [produtos, setProdutos] = useState(() => {
    const dadosSalvos = localStorage.getItem("produtos");
    return dadosSalvos ? JSON.parse(dadosSalvos) : [ ];
  });
  
  const [produtoEditando, setProdutoEditando] = useState(null);
  
  useEffect(() => {
    localStorage.setItem("produtos", JSON.stringify(produtos));
  }, [produtos]);
  
  function limparTudo() {
    setProdutos([ ]);
    localStorage.removeItem("produtos");
  }
  
  const adicionarProduto = (novoProduto) => {
    setProdutos([...produtos, novoProduto]);
  };
  
  const iniciarEdicao = (produto) => {
    setProdutoEditando(produto);
  };
  
  
  const atualizarProduto = (produtoAtualizado) => {
    const listaAtualizada = produtos.map((produto) =>
      produto.id === produtoAtualizado.id ? produtoAtualizado : produto
  );
  setProdutos(listaAtualizada);
  setProdutoEditando(null); 
};

const removerProduto = (id) => {
  const novosProdutos = produtos.filter((produto) => produto.id !== id);
  setProdutos(novosProdutos);
};

return (
  <div className="App">
  <h1>Sistema de Produto</h1>
  
  <ProdutoForm 
  onAdicionar={adicionarProduto}
  onAtualizar={atualizarProduto}
  produtoEditando={produtoEditando}
  />

  <button onClick={limparTudo}>Limpar Tudo</button>
  
  <ListaProdutos 
  produtos={produtos} 
  onRemover={removerProduto}
  onEditar={iniciarEdicao} 
  />
  </div>
);
}

export default App;