import React from 'react'
import {navLinks} from './navLinks'

function MobileNavBar({toggleNavBar}) {

  return (
    <div className="mobile-nav" id="mobile-nav">
        <div className="container">
            <div  className="mobile-nav-menu">
            <ul className="navbar-nav">
                {navLinks.map(({href, label}, index)=>(
                <li className="nav-item" key={href}>
                <a className="nav-link nav-link-mobile-toggler" {...(index === 0 ? {'aria-current': 'page'} : {})} href={href}>{label}</a>
                </li>
                ))}
            </ul>
            </div>
        </div>
    </div>
  )
}

export default MobileNavBar