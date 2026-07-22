const CapacityBar = ({
  usedBytes = 0,
  totalBytes = 0,
}) => {
  const percentage =
    totalBytes > 0
      ? Math.min((usedBytes / totalBytes) * 100, 100)
      : 0;

  const remainingBytes = Math.max(
    totalBytes - usedBytes,
    0
  );

  const isWarning = percentage >= 80;
  const isFull = percentage >= 100;

  return (
    <div
      className="
        rounded-3xl
        border
        border-[#431194]/40
        bg-white/[0.03]
        p-7
        backdrop-blur-xl
        shadow-[0_0_30px_rgba(67,17,148,0.18)]
      "
    >
      {/* Header */}

      <div className="mb-6 flex items-center justify-between">

        <h3 className="text-xl font-bold text-[#fffade]">
          Message Capacity
        </h3>

        <span className="rounded-full bg-[#431194]/20 px-3 py-1 text-sm font-semibold text-[#e8d5b5]">
          {percentage.toFixed(1)}%
        </span>

      </div>

      {/* Progress */}

      <div className="h-4 overflow-hidden rounded-full bg-[#241236]">

        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isFull
              ? "bg-red-500"
              : isWarning
              ? "bg-[#e8d5b5]"
              : "bg-gradient-to-r from-[#431194] via-[#baa1d5] to-[#e8d5b5]"
          }`}
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

      {/* Stats */}

      <div className="mt-6 grid grid-cols-2 gap-5">

        <div className="rounded-2xl border border-[#431194]/30 bg-[#431194]/15 p-4">

          <p className="text-sm text-[#baa1d5]">
            Used
          </p>

          <p className="mt-2 text-lg font-semibold text-[#fffade]">
            {usedBytes} bytes
          </p>

        </div>

        <div className="rounded-2xl border border-[#431194]/30 bg-[#431194]/15 p-4">

          <p className="text-sm text-[#baa1d5]">
            Remaining
          </p>

          <p className="mt-2 text-lg font-semibold text-[#fffade]">
            {remainingBytes} bytes
          </p>

        </div>

      </div>

      {/* Status */}

      {isFull && (
        <div className="mt-6 rounded-xl border border-red-500/30 bg-red-500/10 p-4">
          <p className="text-sm font-medium text-red-300">
            Message is too large for this image.
          </p>
        </div>
      )}

      {!isFull && isWarning && (
        <div className="mt-6 rounded-xl border border-[#e8d5b5]/30 bg-[#e8d5b5]/10 p-4">
          <p className="text-sm font-medium text-[#e8d5b5]">
            Image capacity is almost full.
          </p>
        </div>
      )}
    </div>
  );
};

export default CapacityBar;