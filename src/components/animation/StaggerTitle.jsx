import gsap from 'gsap'
import { useEffect, useRef } from 'react'

const StaggerTitle = ({ sentence, style }) => {
    const wordsRef = useRef([])
    useEffect(() => {
        gsap.fromTo(wordsRef.current,
            {
                y: 170,
                opacity: 0
            },
            {
                y: 0,
                opacity: 1,
                duration: 0.5,
                stagger: 0.3,
                ease:"power3.out"
            }
        )
    }, [])

    const words = sentence.split(" ")
    return (
        <div>
            {
                words.map((word, i) => (
                    <span className={`${style} inline-block`} key={i} ref={(el) => wordsRef.current[i] = el}>{word} </span>
                ))
            }


        </div>
    )
}

export default StaggerTitle
