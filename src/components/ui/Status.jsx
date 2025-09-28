export const Status = ({ status }) => {
  const styles = {
    Aprobado: "bg-[#16A34A] text-white",       // verde
    Desaprobado: "bg-[#DC2626] text-white",   // rojo
    "A revisar": "bg-[#F59E0B] text-black",   // amarillo
    Solicitado: "bg-[#3B82F6] text-white",    // azul
  };

  return (
    <span
      className={`px-3 py-1 rounded text-xs font-bold border-2 border-[#111827] shadow-sm ${
        styles[status] || "bg-gray-300 text-black"
      }`}
    >
      {status}
    </span>
  );
};
