export const Modal = ({ title, children, onClose }) => {
  title = "Estas seguro que desear CANCELAR el turno?";

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-[#E5E5E5] border-2 border-[#111827] p-6 rounded-md w-96 shadow-xl">
        <h3 className="font-bold mb-4 text-[#1E3A8A]">{title}</h3>
        <div>{children}</div>
        <div className="flex justify-end mt-4 space-x-4">
          <button
            onClick={onClose}
            className="bg-[#DC2626] text-white px-3 py-1 rounded border-2 border-[#111827] hover:opacity-90 shadow-md"
          >
            Cancelar
          </button>
          <button
            onClick={onClose}
            className="bg-[#FFD700] text-black px-3 py-1 rounded border-2 border-[#111827] hover:opacity-90 shadow-md"
          >
            Aceptar
          </button>
        </div>
      </div>
    </div>
  );
};
