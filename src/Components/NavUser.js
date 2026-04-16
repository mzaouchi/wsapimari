import { Link } from "react-router-dom"

const NavUser=()=>{
    return(
        <div>
            <ul>
                <Link to='/'><li>Home</li></Link>
                <Link to='/ListUsers'><li>Users</li></Link>
            </ul>
        </div>
    )
}

export default NavUser