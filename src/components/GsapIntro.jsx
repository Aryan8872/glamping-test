import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

export default function ParallaxScene() {
    const arrowBtnRef = useRef(null);

    useEffect(() => {
        // Parallax scrolling animation
        gsap.timeline({
            scrollTrigger: {
                trigger: ".scrollDist",
                start: "0 0",
                end: "100% 100%",
                scrub: 1,
            },
        })
            .fromTo(".sky", { y: 0 }, { y: -200 }, 0)
            .fromTo(".cloud1", { y: 100 }, { y: -800 }, 0)
            .fromTo(".cloud2", { y: -150 }, { y: -500 }, 0)
            .fromTo(".cloud3", { y: -50 }, { y: -650 }, 0)
            .fromTo(".mountBg", { y: -10 }, { y: -100 }, 0)
            .fromTo(".mountMg", { y: -30 }, { y: -250 }, 0)
            .fromTo(".mountFg", { y: -50 }, { y: -600 }, 0);

        // Arrow button hover & click animations
        const arrowBtn = arrowBtnRef.current;

        const enterHandler = () => {
            gsap.to(".arrow", { y: 10, duration: 0.8, ease: "back.inOut(3)", overwrite: "auto" });
        };
        const leaveHandler = () => {
            gsap.to(".arrow", { y: 0, duration: 0.5, ease: "power3.out", overwrite: "auto" });
        };
        const clickHandler = () => {
            gsap.to(window, { scrollTo: window.innerHeight, duration: 1.5, ease: "power1.inOut" });
        };

        arrowBtn.addEventListener("mouseenter", enterHandler);
        arrowBtn.addEventListener("mouseleave", leaveHandler);
        arrowBtn.addEventListener("click", clickHandler);

        return () => {
            arrowBtn.removeEventListener("mouseenter", enterHandler);
            arrowBtn.removeEventListener("mouseleave", leaveHandler);
            arrowBtn.removeEventListener("click", clickHandler);
        };
    }, []);

    return (
        <div className="relative w-full h-full bg-[#111b29] font-[Montserrat]">
            {/* Scroll distance to trigger GSAP */}
            <div className="scrollDist absolute w-full h-[200%]"></div>

            {/* Main Parallax SVG Scene */}
            <main className="fixed bg-white w-full max-w-[1200px] h-full top-0 left-1/2 -translate-x-1/2">
                <svg viewBox="0 0 1200 800" xmlns="http://www.w3.org/2000/svg">
                    <mask id="m">
                        <g className="cloud1">
                            <rect fill="#fff" width="100%" height="801" y="799" />
                            <image
                                href="https://assets.codepen.io/721952/cloud1Mask.jpg"
                                width="1200"
                                height="800"
                            />
                        </g>
                    </mask>

                    <image
                        className="sky"
                        href="https://assets.codepen.io/721952/sky.jpg"
                        width="1200"
                        height="590"
                    />
                    <image
                        className="mountBg"
                        href="https://assets.codepen.io/721952/mountBg.png"
                        width="1200"
                        height="800"
                    />
                    <image
                        className="mountMg"
                        href="https://assets.codepen.io/721952/mountMg.png"
                        width="1200"
                        height="800"
                    />
                    <image
                        className="cloud2"
                        href="https://assets.codepen.io/721952/cloud2.png"
                        width="1200"
                        height="800"
                    />
                    <image
                        className="mountFg"
                        href="https://assets.codepen.io/721952/mountFg.png"
                        width="1200"
                        height="800"
                    />
                    <image
                        className="cloud1"
                        href="https://assets.codepen.io/721952/cloud1.png"
                        width="1200"
                        height="800"
                    />
                    <image
                        className="cloud3"
                        href="https://assets.codepen.io/721952/cloud3.png"
                        width="1200"
                        height="800"
                    />
                    <text fill="#fff" x="350" y="200">
                        EXPLORE
                    </text>
                    <polyline
                        className="arrow"
                        fill="#fff"
                        points="599,250 599,289 590,279 590,282 600,292 610,282 610,279 601,289 601,250"
                    />

                    <g mask="url(#m)">
                        <rect fill="#fff" width="100%" height="100%" />
                        <text x="350" y="200" fill="#162a43">
                            FURTHER
                        </text>
                    </g>

                    {/* Invisible clickable rectangle for arrow */}
                    <rect
                        ref={arrowBtnRef}
                        id="arrow-btn"
                        width="100"
                        height="100"
                        opacity="0"
                        x="550"
                        y="220"
                        style={{ cursor: "pointer" }}
                    />
                </svg>
            </main>
        </div>
    );
}
