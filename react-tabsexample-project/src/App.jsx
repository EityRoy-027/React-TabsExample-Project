import { useState } from "react";


function App() {
 
   const [active,setActive] = useState('home');
  const [text,setText] = useState('');

  function homeButton(){
// if(active===true){
  setActive('Home');
  setText("Welcome to Home");

  }

   function aboutButton(){
    // if(active===true){
    setActive('About');
  setText("About our Page");

  }

   function contactButton(){
    // if(active===true){
    setActive('Contact');
  setText("Contact Us");
}
  
  return (
    <>
 


     <div className="h-screen flex justify-center items-center">
      
      <div className="w-[450px] h-[300px] bg-blue-200 border-1 border-blue-400 rounded-xl flex flex-col justify-center items-center gap-10">

    <div className="font-bold text-4xl">Tabs Example</div>
    <div className=" w-full flex justify-around items-center text-xl text-gray-700">
      <div><button className={active==='Home'? 'text-blue-700':''} onClick={homeButton}>Home</button></div>
      <div><button className={active==='About'? 'text-blue-700':''}  onClick={aboutButton}>About</button></div>
      <div><button className={active==='Contact'? 'text-blue-700':''}  onClick={contactButton}>Contact</button></div>
    </div>
    
    <div className="text-2xl text-blue-800 font-medium">{text}</div>
      </div>

      </div>         
              
              

    </>
  )
}

export default App
