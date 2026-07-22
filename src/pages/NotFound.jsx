import { Link } from "react-router-dom";
import { ShieldAlert, Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0B0616] px-6">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#431194]/20 blur-[180px]" />

      <div className="relative mx-auto max-w-2xl">

        <div className="rounded-3xl border border-[#431194]/40 bg-white/[0.03] p-10 text-center backdrop-blur-xl shadow-[0_0_40px_rgba(67,17,148,0.25)]">

          {/* Icon */}

          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-[#baa1d5]/30 bg-[#431194]/30 shadow-[0_0_35px_rgba(67,17,148,0.45)]">

            <ShieldAlert
              size={48}
              className="text-[#e8d5b5]"
            />

          </div>

          {/* 404 */}

          <h1 className="mt-8 bg-gradient-to-r from-[#e8d5b5] via-[#fffade] to-[#baa1d5] bg-clip-text text-7xl font-black text-transparent md:text-8xl">

            404

          </h1>

          {/* Title */}

          <h2 className="mt-5 text-3xl font-bold text-[#fffade]">

            Access Denied

          </h2>

          {/* Description */}

          <p className="mx-auto mt-6 max-w-lg leading-8 text-[#baa1d5]">

            The page you're trying to access doesn't exist or may have
            been moved. Return to the secure area and continue protecting
            your messages.

          </p>

          {/* Buttons */}

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">

            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#431194] px-8 py-4 font-semibold text-[#fffade] shadow-[0_0_25px_rgba(67,17,148,0.45)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#5520af]"
            >
              <Home size={18} />
              Back to Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#baa1d5]/30 bg-white/5 px-8 py-4 font-semibold text-[#fffade] backdrop-blur transition-all duration-300 hover:border-[#e8d5b5] hover:bg-[#431194]/20"
            >
              <ArrowLeft size={18} />
              Go Back
            </button>

          </div>

        </div>

      </div>

    </section>
  );
};

export default NotFound;