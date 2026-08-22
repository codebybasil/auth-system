import { useState } from "react";

function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  
  const [formData, setFormData] = useState({
    full_name: "",
    email_address: "",
    password: "",
    confirm_password: "",
    agreed: false,
  });

  const [errors, setErrors] = useState({});

  const handleInput = (e) => {
    const { name, type, checked, value } = e.target;
    const fieldValue = type === "checkbox" ? checked : value;

    setFormData((prev) => ({
      ...prev,
      [name]: fieldValue,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.full_name.trim()) {
      newErrors.full_name = "Full name is required";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email_address) {
      newErrors.email_address = "Email address is required";
    } else if (!emailRegex.test(formData.email_address)) {
      newErrors.email_address = "Please enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 4) {
      newErrors.password = "Password must be at least 4 characters long";
    }

    if (!formData.confirm_password) {
      newErrors.confirm_password = "Please confirm your password";
    } else if (formData.password !== formData.confirm_password) {
      newErrors.confirm_password = "Passwords do not match";
    }

    if (!formData.agreed) {
      newErrors.agreed = "You must agree to the Terms & Conditions";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log(
      `My name is ${formData.full_name} & email is ${formData.email_address}`
    );

    setFormData({
      full_name: "",
      email_address: "",
      password: "",
      confirm_password: "",
      agreed: false,
    });
    setErrors({});
  };

  return (
    <main className="min-h-screen w-full bg-[#013e37] flex items-center justify-center p-4 overflow-y-auto">
      
      {/* 
        ========================================================================
        👇 YAHAN SE CIRCLE KA SIZE CONTROL HOGA 👇
        Abhi ye '800px' par set hai. 
        Agar aur bada chahiye to '800px' ko '850px' ya '900px' kar dein.
        Agar chota chahiye to '750px' ya '700px' kar dein.
        ========================================================================
      */}
      <div
        className="
          relative
          w-[min(94vw,750px)] 
          md:aspect-square
          rounded-[2rem] md:rounded-full
          bg-[#013e37]
          flex items-center justify-center
          shadow-[15px_15px_30px_#002a23,-15px_-15px_30px_#15524b]
          border border-[#ffefb3]/10
          shrink-0
          p-6 md:p-0
        "
      >
        <div className="absolute inset-3 md:inset-4 rounded-[1.75rem] md:rounded-full border border-[#ffefb3]/15 pointer-events-none" />

        {/* 
          Inner Content Width: 460px se 420px kar diya gaya hai taaki button aur 
          divider lines circle ki boundary ko cross na karein.
        */}
        <div className="relative w-full max-w-[420px] text-center">
          <div
            className="
              mx-auto mb-3
              h-14 w-14 sm:h-16 sm:w-16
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
              className="h-7 w-7 sm:h-8 sm:w-8"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <line x1="19" y1="8" x2="19" y2="14" />
              <line x1="22" y1="11" x2="16" y2="11" />
            </svg>
          </div>

          <h1 className="text-xl sm:text-3xl font-bold text-[#ffefb3]">
            Create Account
          </h1>

          <p className="mt-1.5 sm:mt-2 text-xs sm:text-base text-[#ffefb3]/70">
            Register to get started
          </p>

          <form
            onSubmit={handleSubmit}
            className="mt-5 sm:mt-6 space-y-1 sm:space-y-1.5"
          >
            {/* Full Name */}
            <div>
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
                  <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>

                <input
                  name="full_name"
                  type="text"
                  placeholder="Full Name"
                  className="
                    w-full
                    bg-transparent
                    py-3 sm:py-3.5
                    text-xs sm:text-sm text-[#ffefb3]
                    placeholder:text-[#ffefb3]/40
                    outline-none
                  "
                  value={formData.full_name}
                  onChange={handleInput}
                />
              </div>
              <div className="min-h-[1.25rem] mt-0.5 px-2 flex items-center">
                {errors.full_name && (
                  <p className="text-red-400 text-[10px] sm:text-xs leading-tight text-left">
                    {errors.full_name}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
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
                  name="email_address"
                  type="email"
                  placeholder="Email address"
                  className="
                    w-full
                    bg-transparent
                    py-3 sm:py-3.5
                    text-xs sm:text-sm text-[#ffefb3]
                    placeholder:text-[#ffefb3]/40
                    outline-none
                  "
                  value={formData.email_address}
                  onChange={handleInput}
                />
              </div>
              <div className="min-h-[1.25rem] mt-0.5 px-2 flex items-center">
                {errors.email_address && (
                  <p className="text-red-400 text-[10px] sm:text-xs leading-tight text-left">
                    {errors.email_address}
                  </p>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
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
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  className="
                    w-full
                    bg-transparent
                    py-3 sm:py-3.5
                    text-xs sm:text-sm text-[#ffefb3]
                    placeholder:text-[#ffefb3]/40
                    outline-none
                  "
                  value={formData.password}
                  onChange={handleInput}
                />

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
              <div className="min-h-[1.25rem] mt-0.5 px-2 flex items-center">
                {errors.password && (
                  <p className="text-red-400 text-[10px] sm:text-xs leading-tight text-left">
                    {errors.password}
                  </p>
                )}
              </div>
            </div>

            {/* Confirm Password */}
            <div>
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
                  name="confirm_password"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Confirm Password"
                  className="
                    w-full
                    bg-transparent
                    py-3 sm:py-3.5
                    text-xs sm:text-sm text-[#ffefb3]
                    placeholder:text-[#ffefb3]/40
                    outline-none
                  "
                  value={formData.confirm_password}
                  onChange={handleInput}
                />

                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="shrink-0 text-[#ffefb3]/50 hover:text-[#ffefb3] transition"
                >
                  {showConfirmPassword ? (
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
              <div className="min-h-[1.25rem] mt-0.5 px-2 flex items-center">
                {errors.confirm_password && (
                  <p className="text-red-400 text-[10px] sm:text-xs leading-tight text-left">
                    {errors.confirm_password}
                  </p>
                )}
              </div>
            </div>

            {/* Terms Checkbox */}
            <div>
              <div className="flex items-center justify-center text-xs sm:text-sm mt-1">
                <label className="flex items-center gap-2 text-[#ffefb3]/70 cursor-pointer">
                  <input
                    type="checkbox"
                    name="agreed"
                    checked={formData.agreed}
                    onChange={handleInput}
                    className="h-4 w-4 accent-[#ffefb3] cursor-pointer"
                  />
                  I agree to the Terms & Conditions
                </label>
              </div>
              <div className="min-h-[1.25rem] mt-0.5 px-2 flex items-center justify-center">
                {errors.agreed && (
                  <p className="text-red-400 text-[10px] sm:text-xs leading-tight text-center">
                    {errors.agreed}
                  </p>
                )}
              </div>
            </div>

            {/* Signup Button */}
            <button
              type="submit"
              className="
                group
                w-full
                rounded-2xl
                bg-[#ffefb3]
                py-3 sm:py-3.5
                font-semibold
                text-[#013e37]
                shadow-[8px_8px_16px_#002a23,0_0_15px_rgba(255,239,179,0.15)]
                transition-all duration-200
                hover:scale-[1.02]
                hover:shadow-[10px_10px_24px_#001f1b,0_0_25px_rgba(255,239,179,0.25)]
                active:scale-[0.98]
                mt-1
              "
            >
              <span className="inline-flex items-center gap-3">
                Sign Up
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

          {/* 
            Divider: Lines ko w-[80%] kar diya hai taaki wo circle ki boundary ko 
            touch na karein aur andar hi rahein.
          */}
          <div className="my-3 sm:my-4 flex items-center gap-3 w-[80%] mx-auto">
            <div className="h-px flex-1 bg-[#ffefb3]/20" />
            <span className="text-xs text-[#ffefb3]/50">OR</span>
            <div className="h-px flex-1 bg-[#ffefb3]/20" />
          </div>

          {/* Login Link */}
          <p className="text-xs sm:text-sm text-[#ffefb3]/70">
            Already have an account?{" "}
            <button
              type="button"
              className="font-medium text-[#ffefb3] hover:text-[#fffce8] transition"
            >
              Login
            </button>
          </p>
        </div>
      </div>
    </main>
  );
}

export default Signup;