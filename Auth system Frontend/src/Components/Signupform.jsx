import { useState } from "react";

export default function SignupForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });
  const [show, setShow] = useState(false);

  const handleSubmit = async (e) => {
    // if called from a form submit, prevent default
    if (e && typeof e.preventDefault === "function") e.preventDefault();

    try {
      // validate all fields (trim to avoid only-space input)
      if (
        formData.username.trim() === "" ||
        formData.email.trim() === "" ||
        formData.password.trim() === ""
      ) {
        alert("Please fill out all fields");
        return;
      }

      const res = await fetch("http://localhost:5000/shoplite/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      // log status and body (if any)
      console.log("signup response status:", res.status);
      try {
        const data = await res.json();
        console.log("signup response json:", data);
      } catch (jsonErr) {
        console.log("no json response or failed to parse json");
      }
    } catch (error) {
      console.log("tere se galti huwa he tera galti", error);
    }

    // clearing input

    setFormData({
      username: "",
      email: "",
      password: "",
    });
  };

  const togglePassword = () => {
    setShow(!show);
  };

  return (
    <>
      <div className="bg-slate-400 p-10 flex items-center justify-center">
        <div className="flex flex-col gap-10 bg-slate-200 rounded-md p-10">
          <div className="userName">
            <label htmlFor="">UserName</label>
            <input
              className="bg-slate-300 rounded-xl w-full p-3"
              type="text"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
            />
          </div>
          <div className="userEmail">
            <label htmlFor="">Email</label>
            <input
              className="bg-slate-300 rounded-xl  w-full p-3"
              type="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
          </div>
          <div className="userPassword flex flex-rows">
            <label htmlFor="">Password</label>
            <input
              className="bg-slate-300 rounded-xl w-full p-3"
              type={show ? "text" : "password"}
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
            />
            <button type="button" className="p-3" onClick={togglePassword}>
              {/* <i class="fa-solid fa-eye"></i> */}
              {show ? "hide" : "show"}
            </button>
          </div>
          <div>
            <button
              type="button"
              className="password bg-green-500 text-white text-bold p-5 rounded-md"
              onClick={handleSubmit}
            >
              SignUp
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
