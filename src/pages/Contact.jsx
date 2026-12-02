function Contact() {
    return (
        <div className="flex min-h-screen justify-center items-center">
            <form className="border border-gray-300 sm:px-20 px-15 py-10 flex flex-col gap-3"> 
                <div className="flex flex-col gap-2">
                    <label>Full Name : </label>
                    <input type="text" placeholder="Enter your Full Name" className="border border-gray-300 px-4 py-1" />
                </div>

                 <div className="flex flex-col gap-2" >
                    <label>Email : </label>
                    <input type="text" placeholder="Enter your email address" className="border border-gray-300 px-4 py-1" />
                </div>

                 <div className="flex flex-col gap-2">
                    <label>Subject : </label>
                    <input type="text" placeholder="Enter a subject" className="border border-gray-300 px-4 py-1" />
                </div>

                 <div className="flex flex-col gap-2">
                    <label>Message : </label>
                    <textarea placeholder="Write your message" className="border border-gray-300 px-4 py-1"></textarea>
                </div>

                <button className="border border-gray-400 px-4 py-1">Send Message</button>

            </form>
        </div>
    )
}

export default Contact


//contact form-name,email,subject and message
//elements/tags-input , label ,button