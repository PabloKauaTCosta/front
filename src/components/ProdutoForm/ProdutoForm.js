import { useEffect, useState } from "react";

function ProdutoForm({ onAdicionar, onAtualizar, produtoEditando }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [quantidade, setQuantidade] = useState("");

  useEffect(() => {
    if (produtoEditando) {
      setNome(produtoEditando.nome);
      setPreco(produtoEditando.preco);
      setQuantidade(produtoEditando.quantidade);
    } else {

      setNome("");
      setPreco("");
      setQuantidade("");
    }
  }, [produtoEditando]);

  function handleSubmit(e) {
    e.preventDefault();
    
    if (!nome || !preco || !quantidade) {
      alert("Por favor, preencha todos os campos!");
      return;
    }

    const produto = {
      id: produtoEditando ? produtoEditando.id : Date.now(),
      nome,
      preco: Number(preco),
      quantidade: Number(quantidade)
    };

    if (produtoEditando) {
      onAtualizar(produto);
    } else {
      onAdicionar(produto);
    }

    setNome("");
    setPreco("");
    setQuantidade("");
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin: "20px 0", textAlign: "center" }}>
      <h3>{produtoEditando ? "Editar Produto" : "Novo Produto"}</h3>
      <input
        placeholder='Nome'
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <input
        type="number"
        placeholder='Preço'
        value={preco}
        onChange={(e) => setPreco(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <input
        type="number"
        placeholder='Quantidade'
        value={quantidade}
        onChange={(e) => setQuantidade(e.target.value)}
        style={{ margin: "5px", padding: "5px" }}
      />
      <button type='submit' style={{ padding: "5px 10px", cursor: "pointer" }}>
        {produtoEditando ? "Salvar Atualização" : "Adicionar"}
      </button>
    </form>
  );
}

export default ProdutoForm;