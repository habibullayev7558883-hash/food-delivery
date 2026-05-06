import React from 'react'
import '../components/Hero.css'
import { Link } from 'react-router-dom'
import main from '../assets/hero-main.svg'
import time from '../assets/time.svg'
import delivery from '../assets/delivery.svg'
import paris from '../assets/paris.svg'
import rest1 from '../assets/restaurant1.svg'
import rest2 from '../assets/restaurant2.svg'
import rest3 from '../assets/restaurant3.svg'
import rest4 from '../assets/restaurant4.svg'

import bagel from '../assets/bagel.svg'
import burger from '../assets/burger.svg'
import chiken from '../assets/chicken.svg'
import fish from '../assets/fish.svg'
import fishnchips from '../assets/fishnchips.svg'
import vegan from '../assets/vegan.svg'
import pizza from '../assets/pizza.svg'
import pasta from '../assets/raviolli.svg'

import kitchen from '../assets/kitchen.svg'
import specialities from '../assets/specialities.svg'
import litiesmain from '../assets/lities-main.svg'

import rectangle10 from '../assets/rectangle10.svg'
import rectangle11 from '../assets/rectangle11.svg'
import rectangle12 from '../assets/rectangle12.svg'
import rectangle13 from '../assets/rectangle13.svg'


const Hero = () => {
  return (
    <section className='hero'>
        <div className="container">
            <div className="hero__wrapper">

                <div className="hero__left left">
                    <div className="left__box">
                    <p className='hero__title'>Your Food court <br /> at home</p>    
                    </div>  
                    <div className="left__link-box">
                        <Link to='/delevery'>
                        <div className='left__delevery'>
                            <p className='left__desc'>Delivery<br/><span className='left__span'>Order in</span></p>
                        </div>
                        </Link>
                        <Link to='/takeout'>
                        <div className='left__takeout'>
                            <p className='left__desc'>Takeout<br/><span className='left__span'>Grab and go</span></p>
                        </div></Link>
                    </div>
                </div>

                <div className="hero__right right">
                    <img className='right__img' src={main} alt="mian" />
                </div>


            </div>

            
            {/* bottom */}

            <div className="hero__bottom bottom">
                <div className="bottom__wrapper">
                    <ul className='bottom__list'>
                        <li className='bottom__item'>
                            <img src={time} alt="time" />
                            <p className='bottom__desc'>delivery in all paris in less than 30 minutes</p>
                        </li>
                        <li className='bottom__item'>
                            <img src={delivery} alt="" />
                            <p className='bottom__desc'>Free delivery from 29 euros</p>
                        </li>
                        <li className='bottom__item'>
                            <img src={paris} alt="" />
                            <p className='bottom__desc'>Only fresh and French products</p>
                        </li>
                    </ul>
                </div>
            </div>


            
            
            {/* restaurants */}

            <div className="hero__rest rest">
                <div className="rest__wrapper">

                    <div className="rest__top-box1">
                        <h3 className='rest__title'>Restaurants</h3>  
                        <Link className='rest__link' to='/show'>show all</Link>  
                    </div>

                    <ul className='rest__list'>
                        <li className='rest__item'><img src={rest1} alt="restaurant" /></li>
                        <li className='rest__item'><img src={rest2} alt="restaurant" /></li>
                        <li className='rest__item'><img src={rest3} alt="restaurant" /></li>
                        <li className='rest__item'><img src={rest4} alt="restaurant" /></li>
                    </ul>
                </div>
            </div>


            {/* near */}

        <section className='hero__near'>

           
            <div className="near">
                <div className="near__wrapper">

                    <div className="near__left">
                        <p className='near__title'>Your nearest restaurants</p>
                        <div className="near__left-box">
                            <p className='near__desc'>Each kitchen works with its own delivery area <br /> to deliver food to you as soon as possible</p>
                        </div>
                    </div>

                    <div className="near__right">
                        <input className='near__inp' placeholder='Enter delivery address' type="text"/>
                        <Link className='near__btn' to='/sent'><button className='near__btn-text' type='send'>send</button></Link>
                    </div>
                </div>
            </div>
        </section>


        {/* start special  */}

        <div className="special">
            <div className="special__wrapper">

                <div className="special__top">
                    <h3 className='special__top-title'>Specialities</h3>
                    <Link className='special__top-link'>send</Link>
                </div>

                <ul className='special__list'>
                    <li className='special__item'>
                        <div className="special__box1">
                            <img className='special__img' width={48} height={48} src={bagel} alt="bagel" />
                            <p className='special__desc1'>Bagel</p>
                        </div>
                    </li>
                    <li className='special__item'>
                        <img className='special__img' width={48} height={48} src={burger} alt="burger" />
                        <p className='special__desc'>Burger</p>
                    </li>
                    <li className='special__item'>
                        <img className='special__img' width={48} height={48} src={chiken} alt="chiken" />
                        <p className='special__desc'>Chicken</p>
                    </li>
                    <li className='special__item'>
                        <img className='special__img' width={48} height={48} src={fish} alt="fish" />
                        <p className='special__desc'>Fish</p>
                    </li>
                    <li className='special__item'>
                        <img className='special__img' width={48} height={48} src={fishnchips} alt="fishnchpis" />
                        <p className='special__desc'>Fish’Chips</p>
                    </li>
                    <li className='special__item'>
                        <img className='special__img' width={48} height={48} src={vegan} alt="vegan" />
                        <p className='special__desc'>Salads</p>
                    </li>
                    <li className='special__item'>
                        <img className='special__img' width={48} height={48} src={pizza} alt="pizza" />
                        <p className='special__desc'>Pizza</p>
                    </li>
                    <li className='special__item'>
                        <img className='special__img' width={48} height={48} src={pasta} alt="pasta" />
                        <p className='special__desc'>Pasta</p>
                    </li>
                </ul>
            </div>
        </div>

        <div className="lities">
        <ul className='lities__list'>
            <li className='lities__item'>
                <img className='lities__img' src={kitchen} alt="kitchen" />
                <p className='lities__desc'>kitchen</p>
            </li>
            <li className='lities__item'>
                <img className='lities__img' src={specialities} alt="specialities" />
                <p className='lities__desc'>specialties</p>
            </li>
            <li className='lities__item'>
                <img className='lities__img' src={specialities} alt="restaurants" />
                <p className='lities__desc'>restaurants</p>
            </li>
            <li className='lities__item'>
                <img className='lities__img' src={kitchen} alt="transport" />
                <p className='lities__desc'>transport costs</p>
            </li>
        </ul>
        </div>

        <div className="lities__main">
            <img src={litiesmain} alt="lities-main" width={1280} height={600} />
        </div>

        <div className="yellow">
            <Link className='yellow__link' to='/yellowkitchens'><h3 className='yellow__title'>#YellowKitchens <span className='yellow__span'>in instagram</span></h3></Link>

            <div className="yellow__wrapper">
                <img src={rectangle10} alt="rectangle10" width={296} height={299} />
                <img src={rectangle11} alt="rectangle11" width={296} height={299} />
                <img src={rectangle12} alt="rectangle12" width={296} height={299} />
                <img src={rectangle13} alt="rectangle13" width={296} height={299} />
            </div>
        </div>

        </div>
    </section>
  )
}

export default Hero