import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";


export default function ManagerLayout({
  children,
}: {
  children: React.ReactNode;
}) {


return (

<div className="manager">


<Sidebar />


<main className="content">


<Header />


{children}


</main>


</div>

);


}