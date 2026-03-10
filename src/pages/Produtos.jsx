import './Produtos.css'
import '../styles/style.css'
import produtos from "../data/produtos.json"
import Card from "../components/Card"

function Produtos() {
    return (
        <>
            <div id='produtos'>
                <h1>Produtos</h1>

                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Ex porro deserunt omnis doloremque? Iusto, dolores
                    provident sed labore voluptates deleniti id ut minima dignissimos molestiae dolorem nisi maiores. Possimus, perspiciatis!</p>

                <div className="container">
                    <div className="grid">
                        {produtos.map(produto => (
                            <Card
                                key={produto.id}
                                titulo={produto.nome}
                                texto={produto.descricao}
                                imagem={produto.imagem}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </>
    )
}

export default Produtos