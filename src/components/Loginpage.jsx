import Login from "./Login"
import Loginbanner from "./Loginbanner"
import Loginfooter from "./Loginfooter"
const Loginpage = () => {
    return <>
        <div>
            <div className="flex flex-row ">
                <Loginbanner />
                <Login />

            </div>
        <Loginfooter/>
        </div>
    </>
}
export default Loginpage