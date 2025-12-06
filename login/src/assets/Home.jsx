import "./Home.css";
import "./Login.css";
import "./Signup.css";
import { Link } from "react-router-dom";
function Home() {
  return (
    <>
      <div className="header">
        <img
          className="logo"
          src="https://vedaacademy.in/_next/image?url=https%3A%2F%2Fapi.vedaacademy.in%2Fstorage%2F1748929801194-473647780-veda%20Logo%20PNG%20(4).png&w=384&q=75"
        ></img>
        <button className="menubutton"> Spoken English </button>
        <button className="menubutton"> JNV </button>
        <button className="menubutton"> Free Study Material &#9660; </button>
        <button className="menubutton"> About Us </button>
        <button className="menubutton"> More &#9660; </button>
        <button className="menubutton"> Contact us </button>
         <button>
          <img
            className="storelogo"
            src="https://vedaacademy.in/_next/image?url=%2Fassets%2Fimg%2Fgeneral%2Fbook.png&w=64&q=75"
          ></img>
        </button>
        <Link to={"/login"}>
          <button className="mainlogin"> Login </button>
        </Link>

        <Link to={"/signup"}>
         <button className="mainsignup"> Signup </button>
        </Link> 

          </div>
          <div classname="pagecontent">
            <h1 className="first"> <b>Shape Your Future Now </b> </h1>
            <h1 className="second"> Join India's Most Trusted Learning App</h1>
            <p> Master CBSE, JNVST, Spoken English and Sainik School with one powerful app designed for every student</p>
        </div>
          

    </>
  );
}
export default Home;
