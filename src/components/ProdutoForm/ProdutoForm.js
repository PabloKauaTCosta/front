import React, { useState } from 'react';
import styles from './ProdutoForm.css';
import { useState } from "react";


function ProdutoForm(onAdicionar) {
    const [nome, setNome] = useState('');
    const [preco, setPreco] = useState('');
    const [quantidade, setQuantidade] = useState('');

    function handleSubmit(event) {
        event.preventDefault();
        
        if (!nome || !preco || !quantidade) {
            alert('Preencha todos os campos!');
            return;
        };

        const produto = {
            nome,
            preco,
            quantidade
        };

        console.log(produto);

        alert('Produto cadastrado!');

        setNome('');
        setPreco('');
        setQuantidade('');
    };

    return (
        <div className="container">
            <form onSubmit={handleSubmit}>

                <div className="campo">
                    <label>Nome</label>
                    <input type="text" placeholder="Digite o nome"value={nome} onChange={(e) => setNome(e.target.value)} />
                </div>
                
                <div className="campo">
                    <label>Preço</label>
                    <input type="number" placeholder="Digite o preço" value={preco} onChange={(e) => setPreco(e.target.value)} />
                </div>
                
                <div className="campo">
                    <label>Quantidade</label>
                    <input type="number" placeholder="Digite a quantidade" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} />
                </div>
                
                <button type="submit">Cadastrar</button>

            </form>
        </div>
    );
};



export default ProdutoForm