import { useDispatch } from 'react-redux'
import authService from "../../appwrite/auth"
import { logout } from '../../store/authSlice'
function Logoutbtn() {


    const dispatch = useDispatch();

    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
        })
    }
    return (
        <button className="px-5 py-2 text-sm md:text-base font-medium text-slate-300 rounded-full transition-all duration-300 hover:bg-red-500/10 hover:text-red-400 active:scale-95 cursor-pointer"
            onClick={logoutHandler}
        >
            Logout
        </button>
    )
}

export default Logoutbtn