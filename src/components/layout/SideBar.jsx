import React, { useState } from "react";

export const SideBar = ({ items = [], onSelect, active }) => {
  return (
    <aside className="w-64 min-h-screen bg-[#C0C0C0] border-r-2 border-[#111827] flex flex-col">
      {/* Encabezado */}
      <div className="bg-[#1E3A8A] text-white px-4 py-3 font-bold text-sm flex items-center gap-2">
        <img src="/icons/odbc-4.png" alt="logo" className="w-5 h-5" />
        Panel de Control
      </div>

      {/* Opciones */}
      <nav className="flex-1 flex flex-col">
        {items.map((item) => (
          <button
            key={item.id}
            onClick={() => onSelect(item.id)}
            className={`flex items-center gap-3 px-4 py-2 text-sm text-left 
              hover:bg-[#FFD700] hover:text-black
              ${
                active === item.id
                  ? "bg-[#FFD700] text-black font-bold"
                  : "text-[#111827]"
              }`}
          >
            <img src={item.icon} alt={item.label} className="w-5 h-5" />
            {item.label}
          </button>
        ))}
      </nav>

      {/* Configuración / Cerrar sesión */}
      <div className="border-t-2 border-[#808080] p-2 flex flex-col gap-1">
        <button
          onClick={() => onSelect("config")}
          className={`flex items-center gap-3 px-4 py-2 text-sm text-left 
            hover:bg-[#FFD700] hover:text-black
            ${
              active === "config"
                ? "bg-[#FFD700] text-black font-bold"
                : "text-[#111827]"
            }`}
        >
          <img
            src="/icons/settings_gear-2.png"
            alt="config"
            className="w-5 h-5"
          />
          Configuración
        </button>
        <button
          onClick={() => onSelect("logout")}
          className="flex items-center gap-3 px-4 py-2 text-sm text-left text-[#DC2626] hover:bg-[#FFD700] hover:text-black"
        >
          <img src="/icons/users_key-4.png" alt="logout" className="w-5 h-5" />
          Cerrar sesión
        </button>
      </div>
    </aside>
  );
};
