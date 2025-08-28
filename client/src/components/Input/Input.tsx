interface InputTypes {
register:any, 
errors:any, 
type:string, 
id: string, 
label:string,
serverError?: string | null
}

const Input = ({register, errors, type, id, label, serverError}:InputTypes) => {
return (
    <div>
      <label htmlFor={id} className="block text-sm mb-1">
        {label}
      </label>
      <input
        step="any"
        id={id}
        type={type}
        {...register(id, type === "number" ? { valueAsNumber: true } : {})}
        className={`
          
          ${serverError != null ? "border-red-500": ""}

          mt-1 w-full rounded border p-2 focus:outline-none focus:ring-2 ${
          errors[id]
            ? "border-red-500 focus:ring-red-200"
            : "border-gray-300 focus:ring-blue-400"
        }`}
      />
      {errors[id] && (
        <p className="text-sm text-red-600">{errors[id].message}</p>
      )}
    </div>
  );
}

export default Input

