"use client";

import Link from "next/link";
import {
  LayoutDashboard,
  Wallet,
  Tags,
  PiggyBank,
  Receipt,
  LogOut,
} from "lucide-react";

import { signOut } from "next-auth/react";


const menu = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Expenses",
    href: "/expenses",
    icon: Wallet,
  },
  {
    name: "Categories",
    href: "/categories",
    icon: Tags,
  },
  {
    name: "Savings",
    href: "/savings",
    icon: PiggyBank,
  },
  {
    name: "Fixed Costs",
    href: "/fixed-expenses",
    icon: Receipt,
  },
];



export default function Sidebar() {


  async function logout(){

    await signOut({
      callbackUrl:"/"
    });

  }



  return (
    <aside
      style={{
        width:250,
        minHeight:"100vh",
        background: "#111111",
        color:"#5c3045",
        boxShadow:"4px 0 25px rgba(180,90,130,0.18)",
        padding:20,
      }}
    >


      <div
      style={{
        width:"150%",
        marginLeft:-10,
        marginBottom:35,
        justifyContent:"center",
        alignItems:"center",
      }}
      >
        <img
          src="/images/name.png"
          alt="BudgetFlow"
          style={{
            width:230,
            height:"auto",
          }}
        />
      </div>



      <nav
        style={{
          display:"flex",
          flexDirection:"column",
          gap:10,
        }}
      >


        {menu.map((item)=>{

          const Icon=item.icon;


          return (

            <Link
              key={item.href}
              href={item.href}
              style={{
                display:"flex",
                alignItems:"center",
                gap:12,
                padding:12,
                borderRadius:12,
                color:"#d3558e",
                textDecoration:"none",
              }}
            >

              <Icon 
                size={20}
                color="#d14c7f"
                />

              {item.name}

            </Link>

          );

        })}


      </nav>




      <button

        onClick={logout}

        style={{
          marginTop:40,
          display:"flex",
          alignItems:"center",
          gap:10,
          background:"transparent",
          border:"none",
          color:"#ffffff",
          cursor:"pointer",
          fontSize:16,
        }}

      >

        <LogOut size={20}/>

        Logout

      </button>



    </aside>
  );

}