import gsap from 'gsap'
import { useEffect } from 'react'
import { FaStar } from 'react-icons/fa'
import check from "../assets/check.jpeg"
import StaggerTitle from './animation/StaggerTitle'
const Packages = () => {

    useEffect(() => {
        const timeline = gsap.timeline()
    }, [])
    return (
        <div className='flex flex-col gap-5 bg-white px-8 lg:px-12'>
            <span className='mt-36'>Our Packages </span>
            <div className='flex flex-row w-full justify-between'>
                <span className='text-5xl w-[55%] lg:w-[50%] xl:w-[40%] lg:text-6xl font-light'>{StaggerTitle({ sentence: "Explore Our Exculsive Tour Packages" })}</span>
                <p className='w-[30%]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatum totam reiciendis eligendi porro rerum laudantium temporibus accusamus, ab consequuntur pariatur?</p>
            </div>


            <div className='flex flex-row w-full mt-24 '>
                <div className='rounded-3xl shadow-xl py-3 px-8'>
                    <div className='h-[300px] w-[480px]'>
                        <img className='w-full h-full rounded-3xl' src='https://nicolemarierichardson.com/wp-content/uploads/2014/07/camping-near-the-lake-background-wallpaper.jpg?w=848' />
                    </div>

                    <div className='flex flex-col mt-5 gap-1'>
                        <p className='flex justify-between'>
                            <span className='text-[26px] font-light'>Camping ground</span>
                            <span className='flex items-center gap-3'>
                                <FaStar className='text-amber-300' size={20} />
                                4.8
                            </span>
                        </p>

                        <span className='font-bold text-[24px]'>$456</span>

                        <section className='flex flex-row items-end justify-between'>
                            <div className='flex flex-col gap-1'>
                                <span className='flex  items-center flex-row gap-3'>
                                    <img src={check} className='w-4 h-4 object-cover' />
                                    <span>Including Accomedation</span>
                                </span>
                                <span className='flex items-center flex-row gap-3'>
                                    <img src={check} className='w-4 h-4 object-cover' />
                                    <span>Including Accomedation</span>
                                </span>
                                <span className='flex items-center flex-row gap-3'>
                                    <img src={check} className='w-4 h-4 object-cover' />
                                    <span>Including Accomedation</span>
                                </span>
                            </div>

                            <button className="description bg-[#16404E] text-white rounded-4xl px-6 py-2">Booking </button>
                        </section>

                    </div>

                </div>

            </div>

        </div>
    )
}

export default Packages
