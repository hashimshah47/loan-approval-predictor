type ButtonProps = {
  onClick?: () => void;
  loading: boolean;
  loading_text: string;
  text: string;
  type?:"submit" | "reset" | "button";
  color: string;
};

const Button = ({loading, loading_text, text, type, color }: ButtonProps) => {
  return (
    <div>
      <button
        type={type ?? "submit"} 
        // onClick={(e) => onClick?.()}
        disabled={loading}
        className={`p-10 w-full rounded bg-[${color}] py-2 text-white transition duration-200 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50`}
      >
        {loading ? loading_text : text}
      </button>
    </div>
  );
};

export default Button