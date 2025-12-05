import Axios  from "axios"
import { userState, useState } from "react"
let User=()=>{
    let [User, setUser]=useState([])
    let Usehandler=()=>{
        Axios.get("https://jsonplaceholder.typicode.com/users")
        .then((Response)=>{setUser(Response.data)})
        .catch((err)=>{console.log(err.name)})
    }
    return <div>
                <pre>{JSON.stringify(User)}</pre>
                <button onClick={Usehandler}>GetUser</button>
                <table>
                   <thead>
                    <tr>
                         <th>Uid</th>
                         <th>Name</th>
                         <th>Email</th>
                    </tr>
                   </thead>
                   <tbody>
                     {
                        User.map((User)=>{
                           return <tr key={User.id}>
                              <td>{User.id}</td>
                              <td>{User.name}</td>
                              <td>{User.email}</td>
                              <td>{User.address.city}</td>
                            </tr>
                          })
                      }
                   </tbody>
                </table>
        </div>

}
export default User;