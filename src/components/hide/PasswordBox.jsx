import { useMemo, useState } from "react";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";

const PasswordBox = ({ password, setPassword }) => {
  const [showPassword, setShowPassword] = useState(false);

  const passwordStrength = useMemo(() => {
    let score = 0;

    if (password.length >= 8) score++;
    if (/[A-Z]/.test(password)) score++;
    if (/[a-z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[^A-Za-z0-9]/.test(password)) score++;

    if (password.length === 0)
      return {
        label: "",
        color: "bg-[#431194]",
        width: "w-0",
      };

    if (score <= 2)
      return {
        label: "Weak",
        color: "bg-red-500",
        width: "w-1/3",
      };

    if (score <= 4)
      return {
        label: "Medium",
        color: "bg-[#e8d5b5]",
        width: "w-2/3",
      };

    return {
      label: "Strong",
      color: "bg-green-500",
      width: "w-full",
    };
  }, [password]);

  return (
    <div className="space-y-5">

      {/* Header */}

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h2 className="text-2xl font-bold text-[#fffade]">
            Secret Password
          </h2>

          <p className="mt-1 text-sm text-[#baa1d5]">
            This password is required to decrypt the hidden message.
          </p>

        </div>

        {password && (
          <span
            className={`rounded-full px-4 py-2 text-sm font-semibold ${
              passwordStrength.label === "Strong"
                ? "border border-green-500/30 bg-green-500/10 text-green-300"
                : passwordStrength.label === "Medium"
                ? "border border-[#e8d5b5]/30 bg-[#e8d5b5]/10 text-[#e8d5b5]"
                : "border border-red-500/30 bg-red-500/10 text-red-300"
            }`}
          >
            {passwordStrength.label}
          </span>
        )}

      </div>

      {/* Input */}

      <div
        className="
          relative
          rounded-3xl
          border
          border-[#431194]/40
          bg-white/[0.03]
          backdrop-blur-xl
          shadow-[0_0_30px_rgba(67,17,148,0.18)]
          transition-all
          duration-300
          focus-within:border-[#baa1d5]/40
          focus-within:shadow-[0_0_40px_rgba(67,17,148,0.35)]
        "
      >

        <LockKeyhole
          size={22}
          className="absolute left-5 top-1/2 -translate-y-1/2 text-[#baa1d5]"
        />

        <input
          type={showPassword ? "text" : "password"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter a secure password..."
          className="
            w-full
            rounded-3xl
            bg-transparent
            py-5
            pl-14
            pr-16
            text-[#fffade]
            placeholder:text-[#baa1d5]/60
            outline-none
          "
        />

        <button
          type="button"
          onClick={() => setShowPassword((prev) => !prev)}
          className="
            absolute
            right-5
            top-1/2
            -translate-y-1/2
            text-[#baa1d5]
            transition
            duration-300
            hover:text-[#fffade]
            hover:scale-110
          "
        >
          {showPassword ? (
            <EyeOff size={22} />
          ) : (
            <Eye size={22} />
          )}
        </button>

      </div>

      {/* Strength */}

      <div>

        <div className="mb-3 flex items-center justify-between">

          <span className="text-sm text-[#baa1d5]">
            Password Strength
          </span>

          {password && (
            <span className="text-sm font-medium text-[#e8d5b5]">
              {passwordStrength.label}
            </span>
          )}

        </div>

        <div className="h-3 overflow-hidden rounded-full bg-[#241236]">

          <div
            className={`h-full rounded-full transition-all duration-500 ${passwordStrength.color} ${passwordStrength.width}`}
          />

        </div>

      </div>

      {/* Hint */}

      <div className="rounded-2xl border border-[#431194]/30 bg-[#431194]/15 p-4">

        <p className="text-sm leading-6 text-[#baa1d5]">
          Use at least <span className="font-semibold text-[#fffade]">8 characters</span> including uppercase letters, lowercase letters, numbers, and special symbols for maximum security.
        </p>

      </div>

    </div>
  );
};

export default PasswordBox;