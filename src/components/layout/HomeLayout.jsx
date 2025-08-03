import React from "react";
import Nav from "../Nav";
import Footer from "../Footer";
import { Outlet, useLocation } from "react-router";
import HeroExt from "../../pages/HeroExt";
import Extra from "../../pages/Extra";

const HomeLayout = () => {
  const location = useLocation();
  const isListsPage = location.pathname === "/lists";
  const ismylists = location.pathname === "/mylists";
  const isDetailsPage = location.pathname.startsWith("/details/");
  const isfindroommates = location.pathname === "/findroommates";

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <header>
        <Nav />
      </header>
      <main className="flex-grow container mx-auto px-4">
        <Outlet />


        {!isListsPage && !isDetailsPage && !isfindroommates && !ismylists && (
          <>
            <HeroExt />
            <Extra />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default HomeLayout;
