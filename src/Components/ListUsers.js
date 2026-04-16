import axios from "axios"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const ListUsers=()=>{

    const [users, setUsers] = useState([])
    const [loading, setLoading] = useState(true)

    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then((res)=> setUsers(res.data))
        .then(()=> setLoading(false))
        .catch((err)=> console.log(err))
    },[])

    return(
        <div>
            <h2>List User</h2>
            {
               loading ? <h1>CHARGEMENT</h1> :  users.map((el,i,t)=> <Link to={`/Profil/${el.id}`} key={i}><h3 >{el.name}</h3></Link> )
            }
        </div>
    )
}

export default ListUsers