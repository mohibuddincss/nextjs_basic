import { log } from 'node:console';
import React from 'react'

const page = async () => {
    const data  = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await data.json()
    console.log(users);
    
  return (
    <div>
        <div>users</div>
        <div>User{new Date().toLocaleTimeString()}</div>
        {users.map((item:{name:string; id:number})=>{
            return <p key={item.id}>{item.name}</p>
        })}
    </div>
  )
}

export default page

