import { Eraser, Lock } from "lucide-react";

const ActionButtons = ({
  image,
  loading,
  onHide,
  onReset,
}) => {
  return (
    <div className="flex flex-col gap-4 sm:flex-row">

      {/* Hide Button */}
      <button
        onClick={onHide}
        disabled={!image || loading}
        className="
          group
          flex
          flex-1
          items-center
          justify-center
          gap-3
          rounded-2xl
          border
          border-[#431194]/50
          bg-[#431194]
          px-6
          py-4
          font-semibold
          text-[#fffade]
          shadow-[0_0_30px_rgba(67,17,148,0.35)]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:bg-[#5520af]
          hover:shadow-[0_0_40px_rgba(67,17,148,0.55)]
          disabled:cursor-not-allowed
          disabled:border-[#431194]/20
          disabled:bg-[#241236]
          disabled:text-[#baa1d5]/50
          disabled:shadow-none
        "
      >
        <Lock
          size={20}
          className="transition-transform duration-300 group-hover:scale-110"
        />

        {loading ? "Processing..." : "Hide Message"}
      </button>

      {/* Reset Button */}
      <button
        onClick={onReset}
        disabled={loading}
        className="
          group
          flex
          items-center
          justify-center
          gap-3
          rounded-2xl
          border
          border-[#baa1d5]/30
          bg-white/[0.03]
          px-6
          py-4
          font-semibold
          text-[#e8d5b5]
          backdrop-blur-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-[#e8d5b5]
          hover:bg-[#431194]/20
          hover:text-[#fffade]
          disabled:cursor-not-allowed
          disabled:border-[#431194]/20
          disabled:text-[#baa1d5]/40
        "
      >
        <Eraser
          size={20}
          className="transition-transform duration-300 group-hover:rotate-12"
        />

        Reset
      </button>

    </div>
  );
};

export default ActionButtons;