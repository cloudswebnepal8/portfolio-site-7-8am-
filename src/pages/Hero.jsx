import { FaFacebook, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router-dom'

function Hero() {
    return (
        <div className='flex sm:flex-row flex-col-reverse min-h-screen justify-center items-center sm:gap-20 gap-5'>
            {/* left part  */}
            <div className='max-w-3xl flex flex-col justify-center items-center gap-4'>
                <h1 className='text-blue-400 uppercase text-2xl font-bold'>Denish Nepal</h1>
                <h2 className='text-xl text-gray-500 font-semibold'>Full stack Developer and Instructor</h2>
                <p className='text-justify px-4 leading-8'>I design highly scalable and responsive web applications using MongoDB , Express , React and Nodejs.I have 2 years of experience of working as a Full Stack Developer and instructor in Clouds Web Nepal Pvt. Ltd.</p>

                <div className='flex gap-4 '>

                    <a href="cv.pdf" download> 


                        <button className='bg-blue-500 py-3 px-6 font-semibold text-white'>Download CV</button>

                    </a>


                    <Link to="/projects">

                        <button className='px-6 py-3 border border-gray-300 text-gray-700'>View Projects</button>

                    </Link>


                </div>

                <div>
                    <h1 className='text-center font-semibold text-gray-400 sm:text-2xl text-xl'>Social Contacts</h1>
                    <div className='flex gap-8 text-xl sm:text-3xl text-blue-400 py-4'>
                        <a href="https://www.facebook.com/" target="_blank"><FaFacebook /></a>
                        <a href="https://www.linkedin.com/"><FaLinkedin /></a>
                        <a href="https://www.twitter.com/"><FaTwitter /></a>
                        <a href="https://www.github.com/"><FaGithub /></a>
                    </div>
                </div>

            </div>

            {/* right part  */}
            <div>
                <img src="profile.png" className='sm:h-100 sm:w-100 rounded-full h-50 w-50 mt-15 sm:mt-0' />
            </div>
        </div>
    )
}

export default Hero