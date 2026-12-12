import { Link, useLocation } from "react-router"
import Logo from '../../assets/logo.png';
import './navbar.scss';
import { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "../Button/Button";

export default function Navbar() {
    const location = useLocation().pathname;
    const [isMenuExpanded, setMenuExpanded] = useState<boolean>(false);

    const closeMenu = () => {
        setMenuExpanded(false);
    }
    return (
        <nav className='navbar'>
            <Link to="/" className='nav-logo'>
                <img src={Logo} alt="logo"/>
            </Link>
            <div className="nav-links">
                <Link to="/events" 
                    className={`nav-link ${location==='/events' && 'nav-active-link'}`}
                    >
                    Wydarzenia
                </Link>
                <Link to="/about" 
                    className={`nav-link ${location==='/about' && 'nav-active-link'}`}
                    >
                    O nas
                </Link>
                <a className='nav-main-link'>Dołącz do nas</a>
                <Menu className="menu-button" height={32} width={32} onClick={() => {setMenuExpanded(true)}}/>
            </div>
            <div className="navbar-menu" style={{left: isMenuExpanded ? "0%" : "100%"}}>
                <X height={48} width={48} onClick={closeMenu}/>
                <div className="navbar-menu-links">
                    <Link to="/" className='nav-logo' onClick={closeMenu}>
                        <img src={Logo} alt="logo"/>
                    </Link>
                    <Link to="/events" 
                        className={`nav-link ${location==='/events' && 'nav-active-link'}`}
                        onClick={closeMenu}
                        >
                        Wydarzenia
                    </Link>
                    <Link to="/about" 
                        className={`nav-link ${location==='/about' && 'nav-active-link'}`}
                        onClick={closeMenu}
                        >
                        O nas
                    </Link>
                </div>
                <Button variant="crayon">Dołącz do nas</Button>
            </div>
        </nav>
    )
}