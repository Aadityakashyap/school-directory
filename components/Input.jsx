const Input = ({
  label,
  register,
  name,
  type = "text",
  placeholder,
  error,
}) => {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-sm text-gray-300">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        name={name}
        {...register}
        className="w-full rounded-md bg-[#11162a] border border-[#1c2342] px-3 py-2 text-gray-100 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-emerald-400"
      />
      {error && <p className="text-xs text-red-400 mt-1">{error.message}</p>}
    </div>
  );
};

export default Input;
