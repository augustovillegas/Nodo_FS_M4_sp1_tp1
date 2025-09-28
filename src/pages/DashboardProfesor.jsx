import { Button } from "../components/ui/Button";

export const DashboardProfesor = () => {
  return (
    <div className="min-h-screen bg-[#017F82] p-6">
      <h2 className="text-2xl font-bold text-[#1E3A8A] mb-6">
        Solicitudes Pendientes
      </h2>
      <table className="w-full border-2 border-[#111827] bg-white">
        <thead className="bg-[#1E3A8A] text-white">
          <tr>
            <th className="p-2 border border-[#111827]">Alumno</th>
            <th className="p-2 border border-[#111827]">Cohorte</th>
            <th className="p-2 border border-[#111827]">Fecha</th>
            <th className="p-2 border border-[#111827]">Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-[#111827] p-2">Juan Pérez</td>
            <td className="border border-[#111827] p-2">3</td>
            <td className="border border-[#111827] p-2">01/10/2025</td>
            <td className="border border-[#111827] p-2 flex gap-2">
              <Button variant="success">Aprobar</Button>
              <Button variant="danger">Rechazar</Button>
            </td>
          </tr>
          <tr>
            <td className="border border-[#111827] p-2">Juan Pérez</td>
            <td className="border border-[#111827] p-2">3</td>
            <td className="border border-[#111827] p-2">01/10/2025</td>
            <td className="border border-[#111827] p-2 flex gap-2">
              <Button variant="success">Aprobar</Button>
              <Button variant="danger">Rechazar</Button>
            </td>
          </tr>
          <tr>
            <td className="border border-[#111827] p-2">Juan Pérez</td>
            <td className="border border-[#111827] p-2">3</td>
            <td className="border border-[#111827] p-2">01/10/2025</td>
            <td className="border border-[#111827] p-2 flex gap-2">
              <Button variant="success">Aprobar</Button>
              <Button variant="danger">Rechazar</Button>
            </td>
          </tr>
          <tr>
            <td className="border border-[#111827] p-2">Juan Pérez</td>
            <td className="border border-[#111827] p-2">3</td>
            <td className="border border-[#111827] p-2">01/10/2025</td>
            <td className="border border-[#111827] p-2 flex gap-2">
              <Button variant="success">Aprobar</Button>
              <Button variant="danger">Rechazar</Button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
