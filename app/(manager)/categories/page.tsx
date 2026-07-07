"use client";

import { useEffect, useState } from "react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [name, setName] = useState("");


  async function loadCategories() {
    const res = await fetch("/api/categories");
    const data = await res.json();

    setCategories(data);
  }


  useEffect(() => {
    loadCategories();
  }, []);



  async function addCategory() {

    if (!name.trim()) return;


    await fetch("/api/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
      }),
    });


    setName("");

    loadCategories();
  }

  

  return (
    <div style={styles.page}>

      <h1>
        🏷 Categories
      </h1>


      <div style={styles.createCard}>

        <input
          placeholder="Category name"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={styles.input}
        />


        <button
          onClick={addCategory}
          style={styles.button}
        >
          Add category
        </button>

      </div>



      <div style={styles.list}>

        {categories.map((category)=>(

          <div
            key={category.id}
            style={styles.card}
          >

            <h2>
              {category.name}
            </h2>



            <button
              style={styles.deleteButton}
              onClick={async()=>{

                await fetch(
                  `/api/categories/${category.id}`,
                  {
                    method:"DELETE"
                  }
                );

                loadCategories();

              }}
            >
              🗑
            </button>


          </div>

        ))}

      </div>


    </div>
  );
}



const styles:any={


page:{
  padding:30,
  minHeight:"100vh",
},



card:{
  background:"var(--card)",
  padding:20,
  borderRadius:16,
  marginTop:20,
  display:"flex",
  justifyContent:"space-between",
  alignItems:"center",
},



createCard:{
  background:"var(--card)",

  padding:20,

  borderRadius:16,

  marginTop:20,

  maxWidth:400,

  display:"flex",

  flexDirection:"column",

  gap:10,

},



input:{

  display:"block",

  width:"100%",

  padding:12,

  marginTop:10,

  borderRadius:10,

  border:"1px solid var(--border)",

  background:"white",

  color:"#6b3b50",

},



button:{

  marginTop:15,

  padding:"10px 20px",

  borderRadius:10,

  background:"var(--primary)",

  color:"white",

  border:"none",

  cursor:"pointer",

},



list:{

  marginTop:30,

  display:"flex",

  flexDirection:"column",

  gap:10,

},



deleteButton:{

  background:"#ff8fb5",

  color:"white",

  border:"none",

  borderRadius:8,

  width:35,

  height:35,

  cursor:"pointer",

  fontSize:16,

},


};