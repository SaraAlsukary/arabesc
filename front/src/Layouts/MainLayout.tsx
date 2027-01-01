import { Outlet } from "react-router-dom";
import { Footer } from "../components/Footer";
// import { ChatButton } from "../components/ChatButton";
import { Banner } from "../components/Banner";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-cream text-[#2C2A26] overflow-x-hidden">
      <Banner />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      {/* <ChatButton /> */}
    </div>
  );
}
