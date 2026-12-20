import { useState, useEffect } from "react";
import { useLocation } from "react-router";

interface NavbarProps {
    img: string;
}

export default function Navbar({ img }: NavbarProps) {
    const location = useLocation();
    const [open, setOpen] = useState(false);

    useEffect(() => setOpen(false), [location.pathname]);

    return (
        <nav className="bg-paprika sticky w-full z-20 top-0 inset-s-0 text-floral tracking-wider">
            <div className="max-w-7xl flex flex-wrap items-center justify-between mx-auto p-4">
                <div className="flex items-center space-x-3 rtl:space-x-reverse md:flex-1">
                    <img src="/logo.png" className="w-8" alt="Logo" />
                    <span className="self-center text-xl text-heading">Slicele</span>
                </div>
                <div className="flex items-center md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse md:flex-1 md:justify-end">
                    <a href="/profile" className="flex text-sm bg-neutral-primary rounded-full md:me-0 hover:scale-[1.15] transition-transform">
                        <span className="sr-only">Open user menu</span>
                        <img className="w-12 h-12 rounded-full" src={img} alt="user photo" />
                    </a>

                    {/*dropdown*/}
                    <button
                        type="button"
                        onClick={() => setOpen((open) => !open)}
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body rounded-base md:hidden hover:scale-[1.15] transition-transform"
                    >
                        <span className="sr-only">Toggle menu</span>
                        <svg className="w-12 h-12" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                            <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" />
                        </svg>
                    </button>
                </div>
                <div
                    className={`${open ? "flex" : "hidden"} items-center justify-between w-full md:flex md:w-auto md:order-1 md:flex-none`}
                    id="navbar-user"
                >
                    <ul className="text-lg flex flex-col p-4 md:p-0 mt-4 rounded-base md:flex-row md:space-x-8 rtl:space-x-reverse md:mt-0">
                        <li>
                            <a 
                                href="/dashboard" 
                                className={`block py-2 px-3 text-floral rounded md:p-0 hover:scale-[1.05] transition-transform ${location.pathname == "/dashboard" ? "underline decoration-4" : ""}`}
                            >
                                Dashboard
                            </a>
                        </li>
                        <li>
                            <a 
                                href="/create" 
                                className={`block py-2 px-3 text-floral rounded md:p-0 hover:scale-[1.05] transition-transform  ${location.pathname == "/create" ? "underline decoration-4" : ""}`}
                            >
                                Create
                            </a>
                        </li>
                        <li>
                            <a 
                                href="/archive" 
                                className={`block py-2 px-3 text-floral rounded md:p-0 hover:scale-[1.05] transition-transform  ${location.pathname == "/archive" ? "underline decoration-4" : ""}`}
                            >
                                Archive
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
}