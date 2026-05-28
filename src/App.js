import { useState } from "react";
import './App.css';
import ListaProdutos from './components/ProdutoForm/ListaProdutos';

function App() {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");
  
  const [produtos, setProdutos] = useState([
    { id: 1, nome: 'Notebook', preco: 3500, quantidade: 5 },
    { id: 2, nome: 'Mouse', preco: 80, quantidade: 20 },
    { id: 3, nome: 'Teclado', preco: 150, quantidade: 10 }
  ]);
  
  const adicionarProduto = (novoProduto) => {
    setProdutos([...produtos, novoProduto]);
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    
    const novoProduto = {
      id: Date.now(),
      nome,
      preco: Number(preco),
      quantidade: Number(quantidade)
    };
    
    adicionarProduto(novoProduto);
    
    setNome("");
    setPreco("");
    setQuantidade("");
  };
  
  return (
    <div className="App">
    <h1>Sistema de Produto</h1>
    
    <form onSubmit={handleSubmit}>
    <input
    placeholder='Nome'
    value={nome}
    onChange={(e) => setNome(e.target.value)}
    />
    <input
    placeholder='Preço'
    value={preco}
    onChange={(e) => setPreco(e.target.value)}
    />
    <input
    placeholder='Quantidade'
    value={quantidade}
    onChange={(e) => setQuantidade(e.target.value)}
    />
    <button type='submit'>Adicionar</button>
    </form>
    
    <ListaProdutos produtos={produtos} />
    </div>
  );

  function removerProduto(id) {
    const novosProdutos = produtos.filter((produto) => produto.id !== id);
    setProdutos(novosProdutos);

    <ListaProdutos
    produtos={produtos}
    onRemover={removerProduto}
    />
  }
}

export default App;