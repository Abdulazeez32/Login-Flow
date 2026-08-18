import { useRef, useState } from "react";
import { toast,ToastContainer } from "react-toastify";


export default function InputFocus() {
    const[name,setName]=useState("");
    const[email,setEmail]=useState("");
    const[password,setPassword]=useState("");
  const inputRef = useRef(null);
 const validate=()=>{
    if(!name.trim()){
        toast.error("Enter a Name")
    return false;
    }
     if(!email.trim()){
        toast.error("Enter a E-Mail")
    return false;
     }
    if(!email.match((/^[^\s@]+@[^\s@]+\.[^\s@]+$/))){
        toast.error("Enter a Valid  E-mail")
    return false;
    }
    if(password.length<6){
        toast.error("Enter must grater than 6 Chracters")
    return false;
    }
    return true
 }
   const click=()=>{
    inputRef.current.focus()
    if(validate()){
    setName("")
     setEmail("")
     setPassword("")
    toast.info("Reset Successfully")
   }
}
  return (
    <>
      <ToastContainer autoClose={1500} position="top-right" />
    <input 
    ref={inputRef} 
    placeholder="Enter a Name"
    value={name}
    onChange={(e)=>setName(e.target.value)}
    />
    <input 
    ref={inputRef} 
    placeholder="Enter a Mail"
    value={email}
    onChange={(e)=>setEmail(e.target.value)}
    />
    <input 
    ref={inputRef} 
    placeholder="Enter a Password"
    value={password}
    onChange={(e)=>setPassword(e.target.value)}
    />
    <button onClick={click}>Click</button> 
    </>
  )
}



import { useState } from "react"
export default function App(){
  
   
  const [formData, setFormData] = useState();
  const validate=()=>{
if(!username.trim()){
  toast.error("Enter a Name")
  return false
}
if (password.lenght<=8){
   toast.error("Enter a paswsword")
  return false
}
return true
  }

   const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Username:", formData.username);
    console.log("Password:", formData.password);
  };

  return (
    <>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <label>Username:</label><br />
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
        <br /><br />

        <label>Password:</label><br />
        <input
          type="password"
          name="password"
          value={formData.password}
          onChange={handleChange}
        />
        <br /><br />

        <button type="submit">Submit</button>
      </form>
   

    </>
  )
}