import { Link } from "react-router";

export default function Error404(){
    return(
        <div style={{textAlign:"center" , marginTop:"50px"}}>
            <h1>404</h1>
            <h2>Page Not Found</h2>
            <p>The page you are looking for doesn't exists...</p>
            <Link to={"/"}>
           Return to  Home Page
            </Link>
        </div>
    )
}