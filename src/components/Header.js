import { useState } from "react";
import { LOGO_URL } from "../utils/constants";
import { Link } from "react-router-dom";

const Header = () => {

    const [btn, setbtn] = useState('Login');
    const loginHandler = () => {
        btn === 'Login'
            ? setbtn("Logout")
            : setbtn('Login')
        // document.body.style.backgroundColor = btn === 'Login' ? 'black' : 'white';

    }
    return (
        <div className="header">
            <div className="logo-container">
                <img src={LOGO_URL} />
            </div>
            <div className="nav-items">
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/about">About Us</Link>
                    </li>
                    <li>
                        <Link to="/contact">Contact Us</Link>
                    </li>
                    <li>
                        <Link to="/cart" >Cart</Link>
                    </li>
                    <button className="login-btn" onClick={loginHandler} >{btn}</button>
                </ul>
            </div>
        </div>
    )
}

export default Header;



