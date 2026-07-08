"use client";

import { signIn } from "next-auth/react";

export default function Home(){

  return (

    <div style={styles.page}>

      <div style={styles.background}></div>


      <div style={styles.circle} className="welcome-circle">


        <div style={styles.decorTop}>
          ⋆˙⟡⋆.𐙚 ̊ ⋆˙⟡⋆
        </div>


        <h1 
        style={styles.title}
        className="welcome-title"
        >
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
          style={styles.button} className="welcome-button"
          onClick={() =>
            signIn("google", {
              callbackUrl: "/dashboard",
            })
          }
        >
          <span>
            ✧ Continue with ✧
          </span>

          <span 
          style={{
          fontSize:"clamp(16px,3vw,24px)"
          }}
          >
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

minHeight:"100dvh",

display:"flex",

alignItems:"center",

justifyContent:"center",

overflow:"hidden",

position:"relative",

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


width:"clamp(280px,70vw,540px)",
height:"clamp(280px,70vw,540px)",
containerType:"inline-size",
flex:"0 0 auto",

flexShrink:0,

boxSizing:"border-box",

borderRadius:"50%",

background:
"rgba(255,255,255,0.91)",

display:"flex",

flexDirection:"column",

alignItems:"center",

justifyContent:"center",

padding:"clamp(20px, 5vw, 40px)",

position:"relative",

zIndex:1,

boxShadow:
"0 20px 60px rgba(220,120,160,.25)",

border:
"2px solid rgba(255,255,255,.8)",


},




title:{


fontSize:"clamp(24px, 8cqw, 50px)",

fontWeight:800,

margin:0,

letterSpacing:2,

fontFamily:
"'Dancing Script', cursive",


},





subtitle:{


fontSize:"clamp(14px, 5cqw, 30px)",

marginTop:10,

fontFamily:
"'Dancing Script', cursive",


},





text:{


fontFamily:"sans-serif",

fontSize:"clamp(11px, 1.5vw, 16px)",

lineHeight:1,

color:"#a45b78",

marginBottom:25,


},





button:{

width:"clamp(90px,35cqw,180px)",
height:"clamp(90px,35cqw,180px)",

  aspectRatio:"1 / 1",

  flexShrink:0,

  borderRadius:"50%",
  border:"none",

  background:
  "linear-gradient(145deg,#f7a9c4,#fbc8dc)",

  color:"white",

  fontSize:"clamp(11px,1.5vw,15px)",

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


fontSize:"clamp(12px,5cqw,28px)",

marginBottom:10,

color:"#d98aaa",


},





decorBottom:{


marginTop:20,

fontSize:"clamp(12px,5cqw,28px)",

color:"#d98aaa",


},

};