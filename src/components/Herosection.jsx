import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useEffect, useRef } from "react"
import fullcamp from "../assets/fullcamp.png"
const Herosection = () => {
    const titleRef = useRef()
    const heroimageref = useRef()
    gsap.registerPlugin(ScrollTrigger)

    useEffect(() => {
        const timeline = gsap.timeline()

        timeline.fromTo(titleRef.current,
            {
                opacity: 0,
                y: 100
            },
            {
                opacity: 1,
                y: 0,
                duration: 0.4
            }
        ).fromTo('.description',
            {
                y: 200,
                opacity: 0
            },
            {
                y: 0,
                stagger: 0.2,
                opacity: 1,
                duration: 0.5,
                ease: 'power3.out',
                
            }
        ).fromTo(heroimageref.current, {
            opacity: 0,
            y: 10
        }, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease:"power4"
        })

        gsap.fromTo(heroimageref.current,
            { scale: 1 },
            {
                scale: 1.4, duration: 4, scrollTrigger: {
                    trigger: heroimageref.current,
                    start: 'top top',
                    end: '+=800 center  ',
                    scrub: 0.5,

                }
            }
        )
    }, [])
    return (
        <div className="relative z-0 block h-screen w-screen  px-8 lg:px-12 overflow-hidden">
            <div className="w-full pt-36 flex flex-col gap-5 md:flex-row md:gap-0 overflow-hidden">
                <span ref={titleRef} className="md:w-[50%] lg:w-[60%] text-left text-6xl lg:text-8xl">Your Next Adventure Awaits</span>
                <div className=" flex flex-col gap-6 items-start md:w-[50%] lg:w-[40%] text-left font-medium">
                    <span className="description">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptates, tenetur nisi est ab velit amet aperiam doloribus dolore maiores! Quos accusamus eos facilis, cupiditate fugit ad totam maxime nulla nam.
                    </span>
                    <button className="description bg-[#16404E] text-white rounded-4xl px-6 py-2">Booking </button>

                </div>

            </div>

            <div className="relative rounded-lg w-full h-[400px] mt-9 overflow-hidden">
                <img ref={heroimageref} className="w-full h-full rounded-3xl object-cover" src={fullcamp} />


            </div>

        </div>
    )
}

export default Herosection
