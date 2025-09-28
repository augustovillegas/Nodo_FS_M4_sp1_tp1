import { useState } from "react";
import { SideBar } from "../components/layout/SideBar";
import { Button } from "../components/ui/Button";
import { Status } from "../components/ui/Status"; 

export const DashboardAlumno = () => {
  const [active, setActive] = useState("turnos");

  const items = [
    { id: "turnos", label: "Solicitar Turno", icon: "/icons/calendar-1.png" },
    { id: "historial", label: "Historial", icon: "/icons/directory_explorer-5.png" },
    { id: "repositorios", label: "Repositorios", icon: "/icons/directory_net_web-4.png" },
  ];

  return (
    <div className="flex min-h-screen bg-[#017F82]">
      {/* Sidebar */}
      <SideBar items={items} active={active} onSelect={setActive} />

      {/* Contenido */}
      <div className="flex-1 p-6">
        <h2 className="text-2xl font-bold text-[#1E3A8A] mb-6">Mis Turnos</h2>
        <table className="w-full border-2 border-[#111827] bg-white">
          <thead className="bg-[#1E3A8A] text-white">
            <tr>
              <th className="p-2 border border-[#111827]">Asignación</th>
              <th className="p-2 border border-[#111827]">Fecha</th>
              <th className="p-2 border border-[#111827]">Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-[#111827] p-2">Review 1</td>
              <td className="border border-[#111827] p-2">01/10/2025</td>
              <td className="border border-[#111827] p-2">
                <Status status="Aprobado" />
              </td>
            </tr>
            <tr>
              <td className="border border-[#111827] p-2">Review 2</td>
              <td className="border border-[#111827] p-2">05/10/2025</td>
              <td className="border border-[#111827] p-2">
                <Status status="Aprobado" />
              </td>
            </tr>
            <tr>
              <td className="border border-[#111827] p-2">Review 3</td>
              <td className="border border-[#111827] p-2">10/10/2025</td>
              <td className="border border-[#111827] p-2">
                <Status status="Desaprobado" />
              </td>
            </tr>
            <tr>
              <td className="border border-[#111827] p-2">Review 4</td>
              <td className="border border-[#111827] p-2">22/10/2025</td>
              <td className="border border-[#111827] p-2">
                <Status status="Solicitado" />
              </td>
            </tr>
          </tbody>
        </table>
        <div className="mt-4">
          <Button variant="primary">Solicitar nuevo turno</Button>
        </div>
      </div>
    </div>
  );
};
