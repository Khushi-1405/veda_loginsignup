import { Route, Routes } from "react-router-dom";
import Home from "./assets/Home";
import Signup from "./assets/Signup";
import Login from "./assets/Login";

function Allrouter(){
    return(
        <>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/login" element={<Login/>}/>
            <Route path="/signup" element ={<Signup/>}/>
        </Routes>
        
        </>

    );
}
export default Allrouter;
