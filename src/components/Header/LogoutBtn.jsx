import {useDispatch} from 'react-redux'
import authService from '../../appwrite/auth'
import {logout} from '../../store/authSlice'

const LogoutBtn = () => {
    const dispatch = useDispatch();
    const logoutHandler = () => {
        authService.logout().then(() => {
            dispatch(logout())
            window.location.reload()
        })
    }
  return (
    <button className='inline-block px-6 py-2 cursor-pointer duration-200 transition-all hover:bg-blue-200 active:bg-blue-300 rounded-full'
    onClick={logoutHandler}
    >
        Logout
    </button>
  )
}

export default LogoutBtn