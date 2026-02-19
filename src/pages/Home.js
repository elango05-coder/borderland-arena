import React from "react";
import Navbar from "../components/Navbar";
import RoundInfo from "../components/RoundInfo";
import CardSelection from "../components/CardSelection";
import AdminPanel from "../components/AdminPanel";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <div className="container">
        <RoundInfo round={1} />
        <CardSelection />
        <AdminPanel />
      </div>

      <Footer />
    </>
  );
}

export default Home;
