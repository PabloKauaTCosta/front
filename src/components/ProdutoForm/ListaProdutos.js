import './ListaProdutos.css';

function ListaProdutos({ produtos }) {
    return (
        <div className="lista-container">
        <h2>Lista de Produtos</h2>
        
        {
            function ListaProdutos({ produtos, onRemover}) {
                
                const produtosOrdenados = [...produtos].sort((a, b) =>
                    a.nome.localeCompare(b.nome)
            );
            return (
                <div>
                {produtos.map((produto) => (
                    <div key={produto.id}>
                    <h3>{produto.nome}</h3>
                    <p>Preço: R$ {produto.preco}</p>
                    <p>Quantidade: {produto.quantidade}</p>
                    </div>
                ))

            
        }
        </div>
    )
}
};
</div>
);
};

export default ListaProdutos;