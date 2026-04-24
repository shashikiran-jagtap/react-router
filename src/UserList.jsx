import { Link } from "react-router";

function UserList() {
  const userData = [
    { id: 1, name: "Shashi" },
    { id: 2, name: "Pandurang" },
    { id: 3, name: "Omkar" },
    { id: 4, name: "Gaurav" },
    { id: 5, name: "Tejas" },
    { id: 6, name: "Shubham" }
  ];
  return (
    <div style={{marginLeft:20 , textAlign:"center"}}>
      <h1>User List page </h1>
      {
        userData.map((item)=>(
            <div>
                <h4><Link to={"/users/"+item.id}>{item.name}</Link></h4>
            </div>
        ))
      }

       <h1>User List page with Name url </h1>
      {
        userData.map((item)=>(
            <div>
                <h4><Link to={"/users/"+item.id +"/"+ item.name}>{item.name}</Link></h4>
            </div>
        ))
      }
    </div>
  );
}

export default UserList;
