import ProdutoForm from './components/ProdutoForm/ProdutoForm';
import ListaProdutos from './components/ProdutoForm/ListaProdutos';
import './App.css';

function App() {
  
  const produtos = [
    {
      id: 1,
      nome: 'Notebook',
      preco: 3500,
      quantidade: 5
    },
    {
      id: 2,
      nome: 'Mouse',
      preco: 80,
      quantidade: 20
    },
    {
      id: 3,
      nome: 'Teclado',
      preco: 150,
      quantidade: 10
    }
  ];
  
  return (
    <div className="App">
    <h1>Sistema de Produto</h1>
    <ProdutoForm />
    <ListaProdutos produtos = {produtos} />
    </div>
  );
};

export default App;