import './ListaProdutos.css';

function ListaProdutos({ produtos }) {
    return (
        <div className="lista-container">
            <h2>Lista de Produtos</h2>

            {
            produtos.map((produto) => (
            <div className="card" key={produto.id}>
                <h3>{produto.nome}</h3>
                
                <p>Preço: R$ {produto.preco}</p>
                
                <p>Quantidade: {produto.quantidade}</p>
            </div>
            ))
            };
        </div>
    );
};

export default ListaProdutos;