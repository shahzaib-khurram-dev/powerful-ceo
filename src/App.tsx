import { Outlet } from "react-router";
import Header from "./layout/Header";
import Footer from "./layout/Footer";
import Background from "./layout/Background";

export default function App() {
  return <>
    <Header />
    <Outlet />
    <Background />
    <Footer />
  </>
}