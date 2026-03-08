import { useEffect } from "react";
import { useAuth } from "../context/AuthContext"

function ProfilePage() {


  const {user} = useAuth();

  return (
    <div>
      <h1>Hej och välkommen {user?.username}</h1>
    </div>
  )
}

export default ProfilePage