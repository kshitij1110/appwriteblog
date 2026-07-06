import React from "react";
import { Container, Logo, Logoutbtn } from "../index";
import { Link } from "react-router";

import { useSelector } from "react-redux";
import { useNavigate } from "react-router";
function Header() {


    const authStatus = useSelector((state) => state.auth.status)
    const navigate = useNavigate();

    const navItems = [
        {
            name: 'Home',
            slug: "/",
            active: true
        },
        {
            name: "Login",
            slug: "/login",
            active: !authStatus,
        },
        {
            name: "Signup",
            slug: "/signup",
            active: !authStatus,
        },
        {
            name: "All Posts",
            slug: "/all-posts",
            active: authStatus,
        },
        {
            name: "Add Post",
            slug: "/add-post",
            active: authStatus,
        },
    ]


    return (
        <header className="sticky top-0 z-50 py-4 shadow-lg backdrop-blur-md bg-slate-900/85 border-b border-slate-800/80 transition-all duration-300">
            <Container>
                <nav className="flex items-center justify-between">
                    <div className="mr-4 hover:scale-105 transition-transform duration-200">
                        <Link to="/" className="flex items-center gap-2">
                            <Logo width="70px" />
                        </Link>
                    </div>
                    <ul className="flex items-center gap-2 ml-auto">
                        {navItems.map((item) => item.active ? (
                            <li key={item.name}>
                                <button
                                    onClick={() => navigate(item.slug)}
                                    className="px-5 py-2 text-sm md:text-base font-medium text-slate-300 rounded-full transition-all duration-300 hover:bg-violet-500/10 hover:text-violet-400 active:scale-95 cursor-pointer"
                                >
                                    {item.name}
                                </button>
                            </li>
                        ) : null)}

                        {authStatus && (
                            <li className="ml-2">
                                <Logoutbtn />
                            </li>
                        )}
                    </ul>
                </nav>
            </Container>
        </header>
    )
}

export default Header