export const Button = ({ children, variant = "primary", onClick }) => {
  const base = "px-4 py-2 rounded-md font-bold border-2 shadow-md";
  const styles = {
    primary: "bg-[#FFD700] text-black border-[#111827] hover:opacity-90",
    danger: "bg-[#DC2626] text-white border-[#111827] hover:opacity-90",
    success: "bg-[#16A34A] text-white border-[#111827] hover:opacity-90",
  };

  return (
    <button onClick={onClick} className={`${base} ${styles[variant]}`}>
      {children}
    </button>
  );
};
