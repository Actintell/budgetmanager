"use client";

import { signIn } from "next-auth/react";

export default function Home(){

  return (

    <div style={styles.page}>

      <div style={styles.background}></div>


      <div style={styles.circle}>


        <div style={styles.decorTop}>
          ⋆˙⟡⋆.𐙚 ̊ ⋆˙⟡⋆
        </div>


        <h1 style={styles.title}>
          BudgetManager
        </h1>


        <p style={styles.subtitle}>
          Smart personal finance manager
        </p>


        <p style={styles.text}>
          Control expenses, savings and income
          <br/>
          in one beautiful place ♡
        </p>



        <button
          style={styles.button}
          onClick={() =>
            signIn("google", {
              callbackUrl: "/dashboard",
            })
          }
        >
          <span>
            ✧ Continue with ✧
          </span>

          <span style={{fontSize:24}}>
            Google
          </span>
          
        </button>



        <div style={styles.decorBottom}>
          𐙚 ˚₊‧꒰ა ♡ ໒꒱ ‧₊˚
        </div>


      </div>


    </div>

  );

}



const styles:any={


page:{


minHeight:"100vh",

position:"relative",

overflow:"hidden",

display:"flex",

alignItems:"center",

justifyContent:"center",

color:"#7a3b55",

textAlign:"center",

padding:30,


},



background:{


position:"absolute",

top:0,

left:0,

right:0,

bottom:0,

backgroundImage:
"url('/images/welcome-bm.jpg')",

backgroundSize:"cover",

backgroundPosition:"center",

filter:"blur(1.5px)",


zIndex:0,


},





circle:{


width:540,

height:540,

boxSizing:"border-box",

borderRadius:"50%",

background:
"rgba(255, 255, 255, 0.91)",

display:"flex",

flexDirection:"column",

alignItems:"center",

justifyContent:"center",

padding:40,

position:"relative",

zIndex:1,

boxShadow:
"0 20px 60px rgba(220,120,160,.25)",

border:
"2px solid rgba(255,255,255,.8)",


},





title:{


fontSize:50,

fontWeight:800,

margin:0,

letterSpacing:2,

fontFamily:
"'Dancing Script', cursive",


},





subtitle:{


fontSize:30,

marginTop:10,

fontFamily:
"'Dancing Script', cursive",


},





text:{


fontFamily:"sans-serif",

fontSize:16,

lineHeight:1,

color:"#a45b78",

marginBottom:25,


},





button:{
  width:180,
  height:180,
  borderRadius:"50%",
  border:"none",

  background:
  "linear-gradient(145deg,#f7a9c4,#fbc8dc)",

  color:"white",
  fontSize:15,
  fontWeight:"bold",
  cursor:"pointer",

  boxShadow:
  "0 15px 40px rgba(220,120,160,.35)",

  display:"flex",
  alignItems:"center",
  justifyContent:"center",

  flexDirection:"column",
  gap:5,
  
  textAlign:"center",
},





decorTop:{


fontSize:28,

marginBottom:10,

color:"#d98aaa",


},





decorBottom:{


marginTop:20,

fontSize:28,

color:"#d98aaa",


},


};