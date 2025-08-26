import { useState } from "react";
import { FaUser } from "react-icons/fa";
import { FaPlaneDeparture } from "react-icons/fa6";
import { IoMenuSharp } from "react-icons/io5";

const Navbar = () => {
    const navbarLinks = [
        {
            lablel: "Home"
        },
        {
            lablel: "About"
        },
        {
            lablel: "Tour"
        },
        {
            lablel: "Contact Us"
        },
    ]

    const [showSideNavbar, setShowSideNavbar] = useState(false)
    return (
        <div className='w-full block z-20 text-black bg-whitel h-20 fixed flex items-center justify-between gap-10 px-12'>
            <p className="">
                <span className="text-lg text-green-700">Glamping
                </span>
                .
                <span className="text-lg">Himalayas</span>
            </p>

            <div className='hidden lg:flex gap-2 items-center bg-white  rounded-3xl px-3 py-1.5'>
                {
                    navbarLinks.map((link) => (
                        <navbarlink className="px-4  py-1  rounded-2xl hover:shadow-md hover:bg-black/10 cursor-pointer">{link.lablel}</navbarlink>
                    ))
                }

            </div>

            <div className="hidden lg:flex gap-8">
                <FaPlaneDeparture size={40} className="bg-white p-2 rounded-[40%] shadow-sm" />
                <FaUser size={40} className="bg-white p-2 rounded-[40%] shadow-sm" />
            </div>

            <div onClick={() => setShowSideNavbar(!showSideNavbar)} className="block lg:hidden p-2 rounded-[20%] hover:shadow-sm cursor-pointer">
                <IoMenuSharp size={27} />
            </div>
            {
                showSideNavbar && (
                    <div className="fixed right-0 h-full px-4 pt-7 w-[320px] flex flex-col gap-3 top-0 bg-white backdrop-blur-lg shadow-sm ">
                        <div className="flex items-center gap-3">

                            <IoMenuSharp onClick={() => setShowSideNavbar(!showSideNavbar)} className="block lg:hidden p-2  cursor-pointer" size={42} />

                            <p className="">
                                <span className="text-lg text-green-700">Glamping
                                </span>
                                .
                                <span className="text-lg">Himalayas</span>
                            </p>
                        </div>
                        {
                            navbarLinks.map((link) => (
                                <navbarlink className="px-4 py-3 bg-white   cursor-pointer">{link.lablel}</navbarlink>
                            ))
                        }
                    </div>
                )
            }


        </div>
    )
}

export default Navbar
