import React from 'react'
import '../components/Footer.css'
import Logo from '../assets/Logo12.svg'
import googleplay from '../assets/googleplay.svg'
import appstore from '../assets/appstore.svg'
import { Link } from 'react-router-dom'
import instagram from '../assets/instagram.svg'
import twitter from '../assets/twitter.svg'
import facebook from '../assets/facebook.svg'
 

const footer = () => {
  return (
    <footer className='footer'>
        <div className="container">
    <div className="footer__wrapper">

        <div className="footer__box1 box1">
            <Link to='/' ><img className='box1__img' src={Logo} alt="logo"/></Link>
                <hr className='footer__hr' />
            <div className="box1__box">
                <Link to='/appstore' ><img src={googleplay} alt="googleplay" /></Link>
                <Link to='/googleplay' ><img src={appstore} alt="appstore" /></Link>
            </div>
        </div>

        <div className="footer__cover">

        <div className="footer__box2 box2">
            <ul className="footer__list">
                <h3><Link  className='footer__title' to='/aboutus'>About us</Link></h3>
                <li><Link  className='footer__item' to='/concept'>Concept</Link></li>
                <li><Link  className='footer__item' to='/franchise'>Franchise</Link></li>
                <li><Link  className='footer__item' to='/business'>Business</Link></li>
                <li><Link  className='footer__item' to='/restaurant-sing-up'>Restaurant signup</Link></li>
                <li><Link  className='footer__item' to='/invertors'>For Investors</Link></li>
            </ul>
        </div>

        <div className="footer__box3 box3">
            <ul className="footer__list">
                <h3><Link  className='footer__title' to='get-help'>Get help</Link></h3>
                <li><Link  className='footer__item' to='/readFAQs'>Read FAQs</Link></li>
                <li><Link  className='footer__item' to='/restaurants'>Restaurants</Link></li>
                <li><Link  className='footer__item' to='/specialities'>Specialities</Link></li>
                <li><Link  className='footer__item' to='/sing-up-to-delivery'>Sign up to deliver</Link></li>
                <li><Link  className='footer__item' to='/language-eng'>English</Link></li>
            </ul>
        </div>

        <div className="footer__box4 box4">
            <ul className="footer__list">
                <h3><Link className='footer__title' to='/contact-us'>Contact us</Link></h3>
                <li><Link className='footer__item' to='/yellow-kitchen-paris-11'>Yellow kitchen Paris 11</Link></li>
                <li><Link className='footer__item' to='/69-avenue-de-la-republique-75011-Paris'>69 avenue de la Republique 75011 Paris</Link></li>
                <li><Link className='footer__item' to='/0800-111-126'>0800 111 126</Link></li>
                <li><Link className='footer__item' to='/contact@yellowkitchens.com'>contact@yellowkitchens.com</Link></li>
            </ul>
        </div>

        </div>
    </div>

    <div className="footer__bottom bottom">
        <div className="bottom__box1">
            <Link to='.instagram'><img src={instagram} alt="" /></Link>
            <Link to='twitter'><img src={twitter} alt="" /></Link>
            <Link to='facebook'><img src={facebook} alt="" /></Link>
        </div>

        <div className="bottom__box2">
            <Link to='/Privacy-Policy'><p className='bottom__desc'>Privacy Policy</p></Link>
            <Link to='/Terms'><p className='bottom__desc'>Terms</p></Link>
            <Link to='/©-02020-Yellow-kitchen'><p className='bottom__link'>© 2020 Yellow kitchen</p></Link>
        </div>
    </div>



    </div>
    </footer>
  )
}

export default footer