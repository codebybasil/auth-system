import { useState } from "react";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="min-h-screen w-full bg-[#013e37] flex items-center justify-center overflow-hidden p-4">
      {/* Outer Circle */}
      <div
        className="
          relative aspect-square
          w-[min(92vw,600px)]
          rounded-full
          bg-[#013e37]
          flex items-center justify-center
          shadow-[15px_15px_30px_#002a23,-15px_-15px_30px_#15524b]
          border border-[#ffefb3]/10
        "
      >
        {/* Inner Glow */}
        <div className="absolute inset-3 rounded-full border border-[#ffefb3]/15 pointer-events-none" />

        {/* Login Content */}
        <div className="relative w-[85%] max-w-[400px] text-center">
          {/* User Icon */}
          <div
            className="
              mx-auto mb-4
              h-16 w-16
              rounded-full
              flex items-center justify-center
              bg-[#013e37]
              text-[#ffefb3]
              shadow-[8px_8px_16px_#002a23,-8px_-8px_16px_#15524b]
            "
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-8 w-8"
            >
              <circle cx="12" cy="8" r="3.5" />
              <path d="M5 20c.8-3.2 3.1-5 7-5s6.2 1.8 7 5" />
            </svg>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-[#ffefb3]">
            Welcome Back
          </h1>

          <p className="mt-2 text-sm sm:text-base text-[#ffefb3]/70">
            Login to your account
          </p>

          {/* Form */}
          <form className="mt-7 space-y-4">
            {/* Email */}
            <div
              className="
                flex items-center gap-3
                rounded-2xl
                bg-[#013e37]
                px-4
                shadow-[inset_5px_5px_10px_#002a23,inset_-5px_-5px_10px_#15524b]
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5 shrink-0 text-[#ffefb3]/50"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>

              <input
                type="email"
                placeholder="Email address"
                className="
                  w-full
                  bg-transparent
                  py-4
                  text-sm text-[#ffefb3]
                  placeholder:text-[#ffefb3]/40
                  outline-none
                "
              />
            </div>

            {/* Password */}
            <div
              className="
                flex items-center gap-3
                rounded-2xl
                bg-[#013e37]
                px-4
                shadow-[inset_5px_5px_10px_#002a23,inset_-5px_-5px_10px_#15524b]
              "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                className="h-5 w-5 shrink-0 text-[#ffefb3]/50"
              >
                <rect x="5" y="10" width="14" height="10" rx="2" />
                <path d="M8 10V7a4 4 0 0 1 8 0v3" />
              </svg>

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className="
                  w-full
                  bg-transparent
                  py-4
                  text-sm text-[#ffefb3]
                  placeholder:text-[#ffefb3]/40
                  outline-none
                "
              />

              {/* Show Password */}
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="shrink-0 text-[#ffefb3]/50 hover:text-[#ffefb3] transition"
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path d="M3 3l18 18" />
                    <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                    <path d="M9.9 4.3A10.7 10.7 0 0 1 12 4c5 0 8.5 4 9.5 6-.4.8-1.2 2.1-2.5 3.3" />
                    <path d="M6.1 6.1C4.1 7.4 2.9 9.2 2.5 10c1 2 4.5 6 9.5 6 1 0 1.9-.2 2.7-.5" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    className="h-5 w-5"
                  >
                    <path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z" />
                    <circle cx="12" cy="12" r="2.5" />
                  </svg>
                )}
              </button>
            </div>

            {/* Options */}
            <div className="flex items-center justify-between text-xs sm:text-sm">
              <label className="flex items-center gap-2 text-[#ffefb3]/70 cursor-pointer">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[#ffefb3] cursor-pointer"
                />
                Remember me
              </label>

              <button
                type="button"
                className="text-[#ffefb3] hover:text-[#fffce8] transition"
              >
                Forgot password?
              </button>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="
                group
                w-full
                rounded-2xl
                bg-[#ffefb3]
                py-4
                font-semibold
                text-[#013e37]
                shadow-[8px_8px_16px_#002a23,0_0_15px_rgba(255,239,179,0.15)]
                transition-all duration-200
                hover:scale-[1.02]
                hover:shadow-[10px_10px_24px_#001f1b,0_0_25px_rgba(255,239,179,0.25)]
                active:scale-[0.98]
              "
            >
              <span className="inline-flex items-center gap-3">
                Login
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="h-5 w-5 transition-transform group-hover:translate-x-1"
                >
                  <path d="M5 12h14" />
                  <path d="m13 6 6 6-6 6" />
                </svg>
              </span>
            </button>
          </form>

          {/* Divider */}
          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-[#ffefb3]/20" />
            <span className="text-xs text-[#ffefb3]/50">OR</span>
            <div className="h-px flex-1 bg-[#ffefb3]/20" />
          </div>

          {/* Signup */}
          <p className="text-xs sm:text-sm text-[#ffefb3]/70">
            Don't have an account?{" "}
            <button
              type="button"
              className="font-medium text-[#ffefb3] hover:text-[#fffce8] transition"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </main>
  );
};

export default Login;
