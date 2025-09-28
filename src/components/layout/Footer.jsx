export const Footer = () => {
  return (
    <footer className="w-full h-10 bg-[#C0C0C0] flex items-center justify-between border-t border-[#808080] fixed bottom-0 left-0 text-sm font-sans">
      {/* Botón Inicio elevado */}
      <div
        className="flex items-center gap-2 px-3 py-1 ml-1
                   bg-[#E5E5E5] border-2 
                   border-t-white border-l-white 
                   border-b-[#808080] border-r-[#808080] 
                   cursor-pointer hover:bg-[#dcdcdc] active:border-t-[#808080] active:border-l-[#808080] active:border-b-white active:border-r-white"
      >
        <span className="font-bold text-[#111827]">Inicio</span>
      </div>

      {/* Zona derecha hundida */}
      <div
        className="flex items-center gap-4 px-3 py-1 mr-1
             bg-[#e5e5e570] border-2 
             border-t-[#808080] border-l-[#808080] 
             border-b-white border-r-white 
             text-[#111827]"
      >
        <a
          className="text-xs text-blue-600 underline hover:text-blue-800"
          href="https://www.linkedin.com/in/augustovillegas/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Dev. Augusto Villegas
        </a>
        {/*
        <span className="hidden md:inline text-xs">
          {new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </span>
  */}
      </div>
    </footer>
  );
};
