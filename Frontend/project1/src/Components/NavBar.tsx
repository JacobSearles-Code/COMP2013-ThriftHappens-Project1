import logo from '../assets/images/logo.png'
import banner from '../assets/images/banner.png'
import {Link} from "react-router-dom";
import useAuth from "../Hooks/useAuth.ts";

function NavBar() {
    const {currentUser, isAuthenticated, handleLogout} = useAuth();
    return (
        <div className="thriftNavBar">
            <img className="bkgBannerLeft" src={banner} alt=""/>
            <Link to="/"><img src={logo} className="navImg" alt=""/></Link>
            <img className="bkgBannerRight" src={banner} alt=""/>
            <div className="navBtns">
            <Link to="/browse">Browse</Link>
                {!isAuthenticated && (
                    <>
                        <Link to="/login">Login</Link>
                        <Link to="/register">Register</Link>
                    </>
                )}
                {currentUser?.role === "customer" && <Link to="/shop">Shop</Link>}
                {currentUser?.role === "admin" && <Link to="/admin">Inventory</Link>}
                { isAuthenticated && (
                    <>
                        <span className="userTxt">Welcome, {currentUser?.username}</span>
                        <button className="logoutBtn" onClick={handleLogout}>Logout</button>
                    </>
                )}
            </div>
        </div>
    )
}

export default  NavBar;