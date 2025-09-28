import {NavBar} from "./NavBar";

export const Header = () => {
  return (
    <header className="bg-[#1E3A8A] text-white px-6 py-3 flex justify-between items-center shadow-md">
      <h1 className="font-bold text-base lg:text-xl">Universidad Nacional de Catamarca</h1>
      <NavBar />
    </header>
  );
};