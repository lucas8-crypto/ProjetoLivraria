import './Contato.css'
import { useState } from "react"
function Contato() {
    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [mensagem, setMensagem] = useState("")
    function enviarFormulario(e) {
        e.preventDefault()
        alert("Mensagem enviada com sucesso!")
    }
    return (
        <>
            <div id="contatos">

                <p>
                    <h1>Informações para contato</h1>
                    Email: loremipsum@email.com <br />
                    Telefone: 99 99999-9999 <br />
                    Endereço: Rua do Bairro da Cidade 67, Bairro da Cidade, CD <br />
                </p>

                <div className="container">
                <h1>Contato</h1>
                <form onSubmit={enviarFormulario} className="form">
                    <input
                        type="text"
                        placeholder="Nome"
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                    <input
                        type="email"
                        placeholder="Email"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                    <textarea
                        placeholder="Mensagem"
                        onChange={(e) => setMensagem(e.target.value)}
                        required
                    />
                    <button type="submit">
                        Enviar
                    </button>
                </form>
            </div>
            </div>
           
        </>
    )
}

export default Contato