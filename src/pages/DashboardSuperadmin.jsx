import { Button } from "../components/ui/Button";

export const DashboardSuperadmin = () => {
  return (
    <div className="min-h-screen bg-[#017F82] p-6">
      <h2 className="text-2xl font-bold text-[#1E3A8A] mb-6">
        Gestión de Usuarios
      </h2>
      <table className="w-full border-2 border-[#111827] bg-white">
        <thead className="bg-[#1E3A8A] text-white">
          <tr>
            <th className="p-2 border border-[#111827]">Nombre</th>
            <th className="p-2 border border-[#111827]">Email</th>
            <th className="p-2 border border-[#111827]">Rol</th>
            <th className="p-2 border border-[#111827]">Estado</th>
            <th className="p-2 border border-[#111827]">Acción</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td className="border border-[#111827] p-2">Ana López</td>
            <td className="border border-[#111827] p-2">ana@unca.edu.ar</td>
            <td className="border border-[#111827] p-2">Profesor</td>
            <td className="border border-[#111827] p-2 text-[#DC2626]">No aprobado</td>
            <td className="border border-[#111827] p-2 flex gap-2">
              <Button variant="primary">Aprobar</Button>
              <Button variant="danger">Eliminar</Button>
            </td>
          </tr>
           <tr>
            <td className="border border-[#111827] p-2">Ana López</td>
            <td className="border border-[#111827] p-2">ana@unca.edu.ar</td>
            <td className="border border-[#111827] p-2">Profesor</td>
            <td className="border border-[#111827] p-2 text-[#DC2626]">No aprobado</td>
            <td className="border border-[#111827] p-2 flex gap-2">
              <Button variant="primary">Aprobar</Button>
              <Button variant="danger">Eliminar</Button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
};
