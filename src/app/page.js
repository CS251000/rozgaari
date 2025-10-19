"use client";

import GiverDashboard from "@/components/GiverDashboard/GiverDashboard";
import GiverNavbar from "@/components/GiverDashboard/GiverNavbar";
import LandingPage from "@/components/LandingPage/LandingPage";
import LandingNavbar from "@/components/LandingPage/NavBar";
import SeekerNavbar from "@/components/SeekerDashboard/Navbar";
import SeekerDashboard from "@/components/SeekerDashboard/SeekerDashboard";
import { useState } from "react";


export default function Home() {
  const [user,setUser] = useState("null");
  const [role,setRole] = useState("seeker"); 
  return (
    <main className="bg-gray-100 min-h-screen text-black flex flex-col">
      {!user?<LandingNavbar/>:
      (role==="seeker"?<SeekerNavbar/>:<GiverNavbar/>)
      }
      
      {!user?<LandingPage/>:(
        role==="seeker"?<SeekerDashboard/>:<GiverDashboard/>
      )}
    </main>
  );
}
