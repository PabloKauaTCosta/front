import './ListaProdutos.css';

function ListaProdutos({ produtos, onRemover, onEditar }) { // Recebendo onEditar aqui
    const produtosOrdenados = [...produtos].sort((a, b) =>
        a.nome.localeCompare(b.nome)
    );

    return (
        <div className="lista-container">
            <h2>Lista de Produtos</h2>
            
            <div className="produtos-lista-wrapper">
                {produtosOrdenados.map((produto) => (
                    <div key={produto.id} className="card-produto">
                        
                        <div className="info-produto">
                            <h3>{produto.nome}</h3>
                            <p>Preço: R$ {parseFloat(produto.preco).toFixed(2)}</p>
                            <p>Quantidade: {produto.quantidade}</p>
                        </div>
                        
                        <div className="acoes-produto">
                            {/* Botão de Editar adicionado passasndo o produto inteiro */}
                            <button onClick={() => onEditar(produto)} className="btn-editar">
                                Editar
                            </button>

                            {/* Botão de Excluir que você já tinha */}
                            <button onClick={() => onRemover(produto.id)} className="btn-excluir">
                                Excluir
                            </button>
                        </div>
                        
                    </div>
                ))}
            </div>
        </div>
    );
}

export default ListaProdutos;