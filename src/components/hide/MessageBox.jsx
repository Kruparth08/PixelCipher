const MAX_CHARACTERS = 5000;

const MessageBox = ({ message, setMessage }) => {
  const remainingCharacters = MAX_CHARACTERS - message.length;

  return (
    <div className="space-y-5">

      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">

        <div>

          <h2 className="text-2xl font-bold text-[#fffade]">
            Secret Message
          </h2>

          <p className="mt-1 text-sm text-[#baa1d5]">
            This message will be encrypted before being embedded into the image.
          </p>

        </div>

        <span
          className={`
            rounded-full
            px-4
            py-2
            text-sm
            font-semibold
            ${
              remainingCharacters < 200
                ? "bg-red-500/15 text-red-300 border border-red-500/30"
                : "border border-[#431194]/40 bg-[#431194]/20 text-[#e8d5b5]"
            }
          `}
        >
          {message.length} / {MAX_CHARACTERS}
        </span>

      </div>

      {/* Textarea */}
      <div
        className="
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

        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={MAX_CHARACTERS}
          rows={8}
          placeholder="Enter your confidential message..."
          className="
            h-full
            w-full
            resize-none
            rounded-3xl
            bg-transparent
            p-6
            text-[#fffade]
            placeholder:text-[#baa1d5]/60
            outline-none
          "
        />

      </div>

      {/* Footer */}

      <div className="flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">

        <p className="text-[#baa1d5]">
          AES-GCM encryption is applied before hiding your message.
        </p>

        <span className="font-medium text-[#e8d5b5]">
          Remaining: {remainingCharacters}
        </span>

      </div>

    </div>
  );
};

export default MessageBox;