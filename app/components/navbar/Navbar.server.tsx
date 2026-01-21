import { getNavigationData } from "@/lib/navigation/navigation.service";
import Navbar from "./Navbar.client";

export default async function NavbarServer() {
  const nav = await getNavigationData(); 
  return <Navbar nav={nav} />;
}


    