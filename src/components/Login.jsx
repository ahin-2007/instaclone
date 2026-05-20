function Login() {



    return <>

        <div className=" border-l w-1/2  p-13 flex justify-center items-center flex-col gap-7">
            <div className="w-full">
                <h3 className="font-bold">Log  into Instagram</h3>
            </div>
            <input className="w-full border  px-4 h-12 rounded-xl" type="text" placeholder="Mobile Number,username or email" />
            <input type="password" placeholder="password" className="px-4  border rounded-xl h-12 w-full" />
            <button className=" cursor-pointer border-blue-500 border-2 bg-blue-600 font-bold w-full h-10 rounded-3xl">Log in</button>
            <a className="font-bold cursor-pointer">Forgot Password?</a>
            <div className="w-full flex  flex-col gap-3">
                <button className=" hover:bg-gray-200 border  cursor-pointer font-bold w-full h-10 rounded-3xl">Log in with FaceBook</button>
                <button className=" hover:bg-gray-200 cursor-pointer border-blue-500 border font-bold w-full h-10 rounded-3xl">Create new Account</button>
            </div>


        </div>



    </>
}
export default Login