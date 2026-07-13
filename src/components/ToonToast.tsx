import { CheckCircle2, XCircle } from "lucide-react";

interface ToonToastProps {
  title: string;
  message: string;
  image?: string;
  type?: "success" | "error";
}

export default function ToonToast({
  title,
  message,
  image = "/characters/fifi.png",
  type = "success",
}: ToonToastProps) {
  return (
    <div
      className={`w-[340px] rounded-3xl border-4 shadow-2xl p-4 flex gap-4 items-center
      ${
        type === "success"
          ? "bg-gradient-to-r from-[#FFF7AE] to-[#FFD6F6] border-[#FFD93D]"
          : "bg-gradient-to-r from-[#FFE2E2] to-[#FFD4D4] border-red-400"
      }`}
    >
      <img
        src={image}
        alt="character"
        className="w-16 h-16 rounded-full border-4 border-white"
      />

      <div className="flex-1">
        <div className="flex items-center gap-2">
          {type === "success" ? (
            <CheckCircle2 className="text-green-600 w-5 h-5" />
          ) : (
            <XCircle className="text-red-600 w-5 h-5" />
          )}

          <h3 className="font-black text-lg text-[#5B2C6F]">{title}</h3>
        </div>

        <p className="text-sm text-gray-700 mt-1">{message}</p>
      </div>
    </div>
  );
}
