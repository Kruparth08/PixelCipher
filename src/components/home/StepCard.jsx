const StepCard = ({ number, title, description }) => {
  return (
    <div
      className="
        group
        relative
        overflow-hidden
        rounded-3xl
        border
        border-[#431194]/40
        bg-white/[0.03]
        p-8
        text-center
        backdrop-blur-xl
        transition-all
        duration-500
        hover:-translate-y-2
        hover:border-[#baa1d5]/40
        hover:shadow-[0_0_35px_rgba(67,17,148,0.35)]
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          -top-20
          left-1/2
          h-40
          w-40
          -translate-x-1/2
          rounded-full
          bg-[#431194]/20
          blur-3xl
          opacity-0
          transition-all
          duration-500
          group-hover:opacity-100
        "
      />

      {/* Step Number */}
      <div
        className="
          relative
          mx-auto
          mb-7
          flex
          h-16
          w-16
          items-center
          justify-center
          rounded-full
          border
          border-[#baa1d5]/30
          bg-[#431194]/30
          text-xl
          font-bold
          text-[#fffade]
          shadow-[0_0_25px_rgba(67,17,148,0.35)]
          transition-all
          duration-500
          group-hover:scale-110
          group-hover:rotate-6
        "
      >
        {number}
      </div>

      {/* Title */}
      <h3
        className="
          relative
          mb-4
          text-xl
          font-bold
          text-[#fffade]
          transition-colors
          duration-300
          group-hover:text-[#e8d5b5]
        "
      >
        {title}
      </h3>

      {/* Description */}
      <p
        className="
          relative
          leading-7
          text-[#baa1d5]
        "
      >
        {description}
      </p>

      {/* Bottom Progress Line */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-1
          w-0
          rounded-full
          bg-gradient-to-r
          from-[#431194]
          via-[#baa1d5]
          to-[#e8d5b5]
          transition-all
          duration-500
          group-hover:w-full
        "
      />
    </div>
  );
};

export default StepCard;