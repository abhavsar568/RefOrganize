import React from "react";
import "./Navbar.css";
import { NavLink } from "react-router-dom";

const Navbar = () => {
	return (
		<nav className="navbar">
			<div className="app_name">
				<h1>RefOrganize</h1>
				<h5>The tool to help you identify the best sources and organize your notes!</h5>
			</div>

			<div className="navbar_links">
				<NavLink to="/">Citation Checker</NavLink>
				<NavLink to="saved">Saved Citations</NavLink>
			</div>
		</nav>
	);
};

export default Navbar;
