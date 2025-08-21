export const Button = ({
  onClick,
  children,
}: {
  onClick: () => void;
  children: React.ReactNode;
}) => {
  return (
    <button
      onClick={onClick}
      className="px-6 py-5 bg-green-500 hover:bg-green-700 text-white font-bold rounded mt-2"
    >
      {children}
    </button>
  );
};
