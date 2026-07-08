"use client";

import { useSession } from "next-auth/react";


export default function Header() {

  const { data: session } = useSession();


  return (
    <header
      style={{
        minHeight:70,
        background:"var(--card)",
        border:"1px solid var(--border)",
        borderRadius:20,
        marginBottom:25,
        padding:"0 25px",
        display:"flex",
        alignItems:"center",
        justifyContent:"space-between",
        gap:15,
        color:"#6b3b50",
        boxShadow:"0 8px 25px rgba(220,140,170,0.15)",
        overflow:"hidden",
      }}
    >

      <div>

        <h2
          style={{
            margin:0,
            fontSize:22,
            fontWeight:"600",
          }}
        >
          {getGreeting()}, {session?.user?.name?.split(" ")[0]}!
        </h2>


        <span
          style={{
            color:"#b57a91",
            fontSize:14,
          }}
        >
          Manage your money smartly ♡
        </span>

      </div>



      {session?.user && (

        <div
          style={{
            display:"flex",
            alignItems:"center",
            gap:12,
          }}
        >

          <img
            src={session.user.image || ""}
            alt="avatar"
            style={{
              width:45,
              height:45,
              borderRadius:"50%",
              border:"3px solid white",
            }}
          />


          <div>

            <div
              style={{
                color:"#6b3b50",
                fontWeight:"600",
              }}
            >
              {session.user.name}
            </div>


            <small
              style={{
                color:"#b57a91",
              }}
            >
              {session.user.email}
            </small>

          </div>


        </div>

      )}


    </header>
  );
}



function getGreeting() {

  const hour = new Date().getHours();


  if(hour >=5 && hour <12){
    return "Good morning 🌸🌞";
  }


  if(hour >=12 && hour <18){
    return "Good afternoon 🌷";
  }


  if(hour >=18 && hour <20){
    return "Good evening ✨";
  }


  return "Good night 🌙";

}