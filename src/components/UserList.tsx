import { useState,useEffect } from "react";
import Card from './Card'
 type User= { 
        id: number;
        firstName:string;
        lastName:string;
        email:string;
        image:string;
    }
    type apiUserResponce={
        users:User[];
    }

const UserList = () => {
   
    const [users,setUsers]=useState<User[]>([]);
    const [loading,setLoading]=useState<boolean>(true);
    const [error,setError]=useState<string>("");

    useEffect(() => {
     fetch("https://dummyjson.com/users")
     .then(res=>res.json())
     .then((data:apiUserResponce)=>{
        setUsers(data.users);
        setLoading(false)

     }).catch(err=>{
        console.log(err);
        setError("Failed to fetch user")
     })
    }, [])
    if(loading) return <h2>...Loading</h2>
    if(error) return <h2>{error}</h2>
  return (
    <div className="d-flex flex-wrap justify-content-center">
      {users.map(user => (
        <Card
          key={user.id}
          firstName={user.firstName}
          lastName={user.lastName}

          email={user.email}
          image={user.image}
          
        />
      ))}
    </div>
  
  );
}

export default UserList