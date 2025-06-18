import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate()
  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    axios
      .post("http://localhost:4000/api/auth/signUp", {
        name: name,
        email: email,
        password: password,
      })
      .then((res) => {
        console.log(res);
        navigate("/")
        setLoading(false)
      })
      .catch((err) => console.error(err));
  };
  return (
    <>
      {loading ? (
        <>
          <div className="flex justify-center items-center min-h-screen">
            <button className="btn btn-wide">
              <span className="loading loading-spinner"></span>
              Creating Your account
            </button>
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-center items-center h-screen">
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl border">
              <div className="card-body">
                <h1 className="text-3xl font-bold mb-2">Sign Up</h1>
                <fieldset className="fieldset">
                  <label className="input validator">
                    <svg
                      className="h-[1em] opacity-50"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                        <circle cx="12" cy="7" r="4"></circle>
                      </g>
                    </svg>
                    <input
                      type="text"
                      placeholder="Name"
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </label>
                  <div className="validator-hint hidden mb-2">Enter Name</div>

                  <label className="input validator">
                    <svg
                      className="h-[1em] opacity-50"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                      </g>
                    </svg>
                    <input
                      type="email"
                      placeholder="Email"
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </label>
                  <div className="validator-hint hidden mb-2">
                    Enter valid email address
                  </div>
                  <label className="input validator">
                    <svg
                      className="h-[1em] opacity-50"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                    >
                      <g
                        strokeLinejoin="round"
                        strokeLinecap="round"
                        strokeWidth="2.5"
                        fill="none"
                        stroke="currentColor"
                      >
                        <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z"></path>
                        <circle
                          cx="16.5"
                          cy="7.5"
                          r=".5"
                          fill="currentColor"
                        ></circle>
                      </g>
                    </svg>
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Password"
                      minlength="8"
                      pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}"
                      onChange={(e) => setPassword(e.target.value)}
                      title="Must be more than 8 characters, including number, lowercase letter, uppercase letter"
                    />
                  </label>
                  <p className="validator-hint hidden">
                    Must be more than 8 characters, including
                    <br />
                    At least one number <br />
                    At least one lowercase letter <br />
                    At least one uppercase letter
                  </p>
                  <div className="flex justify-between items-center">
                    <div>
                      <label className="label mt-2 ml-1 ">
                        <input
                          type="checkbox"
                          className="checkbox checkbox-sm"
                          onChange={(e) => setShowPassword(!showPassword)}
                        />
                        Show password
                      </label>
                    </div>
                    <div>
                      <a className="link link-hover mt-2 mr-2 label">
                        Forgot password?
                      </a>
                    </div>
                  </div>

                  <button
                    className="btn btn-neutral mt-4"
                    onClick={handleSubmit}
                  >
                    Login
                  </button>
                  <div className="divider">OR</div>
                  <a className="text-center cursor-pointer font-bold" href="/">
                    Already have an account
                  </a>
                </fieldset>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
