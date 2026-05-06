import React from 'react'
import '../components/Header.css'
import { Link } from 'react-router-dom'

import Logo from '../assets/Logo.svg'
import Login from '../assets/log-in.svg'
import buy from '../assets/cart.svg'
import button from '../assets/Button.svg'

const Header = () => {
  return (
    <section>
    <header className='header'>
        <div className="container">
            <div className="header__wrapper">
                <Link to='/'><img src={Logo} alt="" /></Link>
                <ul className='header__list'>
                    <li><Link to='Login'><img src={Login} alt="login" /></Link></li>
                    <li><Link to='buy'><img src={buy} alt="buy" /></Link></li>
                    <li><Link to='button'><img src={button} alt="button" /></Link></li>
                </ul>
            </div>
            <hr />
        </div>
    </header>
    </section>
  )
}

export default Header