import './Signup.css'
function Signup(){
    return (
    //     <>
    // <div className='container'>
    //   <div className='header'>
    //     <div className='data'>
    //         <div className='underline'>
    //             <h1>LOGIN- SIGNUP FORM</h1>             
    //         </div>
    //         <div className='inputs'>
    //             <div className='input1'>
    //                 <img src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyWVC4NrNSvrAwmk2QVpd1oyy5NWjlZnuh_w&s'} alt=""/> 
    //                 <input type="text"/>
    //             </div>
    //             <div className='input2'>
    //                 <img src={'data:image/jpeg;base64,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'} alt=""/> 
    //             <input type="email"/>
    //             </div>
    //             <div className='input3'>
    //                 <img src={'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRL_HsRLKVwbx6CH0NIjnO5os4FpfCmdU4mEQ&s'} alt=""/> 
    //                 <input type="password"/>
    //             </div>
    //       </div>
    //       <div className='forgot-password'> Lost Password? <span className='click'> Click Here! </span> 
    //       </div>

    //       <div className='submit-container'>
    //         <button type="submit">Sign-Up</button>
    //         <button type="submit">Login</button>
    //       </div>

    //     </div>
    //   </div>
    // </div>
       
    //     </>
    <>
       <div className='header'>
        <img className='logo' src='https://vedaacademy.in/_next/image?url=https%3A%2F%2Fapi.vedaacademy.in%2Fstorage%2F1748929801194-473647780-veda%20Logo%20PNG%20(4).png&w=384&q=75' ></img>
        <button className='menubutton'> Spoken English </button>
        <button className='menubutton'> JNV </button>
        <button className='menubutton'> Free Study Material &#9660;  </button>
        <button className='menubutton'> About Us </button>
        <button className='menubutton'> More &#9660; </button>
        <button className='menubutton'> Contact us </button>
        <button> <img className='storelogo' src='https://vedaacademy.in/_next/image?url=%2Fassets%2Fimg%2Fgeneral%2Fbook.png&w=64&q=75'></img> Store </button>
        <button className='mainlogin'> Login </button>
        <button className='mainsignup'> Signup </button>
       </div>
       <div className='holder'>
           <div className='image'> <img src='https://vedaacademy.in/assets/img/about-1/Frame1.png'></img> 
           </div>

        <div className='form'>
            <h1> Signup </h1>
            <p> Already have an account?  <span> Login here </span></p>
            <label className='title'> Email Address* </label>            
            <input className='email' type="text" placeholder="Email"></input>

            <label> Username* </label>             
            <input className='name' type="text" placeholder="Username"></input> 

            <label> Password* </label>             
            <input className='password' type="text" placeholder="Password"></input>

            <label> Confirm Password* </label>             
            <input className='ConfirmPassword' type="text" placeholder="Confirm Password"></input>

            <label>
                <input type="checkbox"/>
                  Accept the terms and privacy policy 
            </label>


            <button className='register'> Register </button>
            <p> Or sign in using </p> 
            <div className='submit'>
                <button className='Facebook'> Login via Facebook </button>
                <button className='Google'> Login via Google+ </button>
            </div>
            
           
    </div>

    </div>
    </>
    )
}
export default Signup 