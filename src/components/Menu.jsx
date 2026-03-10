import {Link} from 'react-router-dom'
import './Menu.css'

import Carousel from "../components/Carousel.jsx" 
import Card from "../components/Card.jsx" 

function Menu(){
    return(
        <nav id='menu'>
            <Link to={'/'}>Home</Link>
            <Link to={'/Empresa'}>Empresa</Link>
            <Link to={'/Produtos'}>Produtos</Link>
            <Link to={'/Contato'}>Contatos</Link>
            <Link to={'/Dogs'}>Dogs</Link>
        </nav>

        
    )
}

export default Menu