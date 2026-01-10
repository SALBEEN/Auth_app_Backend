import { useState } from "react";

export default function Signinform() {
  const [signinData, setSigninData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e) => {
    // if called from a form submit, prevent default
    if (e && typeof e.preventDefault === "function") e.preventDefault();
    try {
      // validate all fields (trim to avoid only-space input)
      if (
        signinData.username.trim() === "" ||
        signinData.email.trim() === "" ||
        signinData.password.trim() === ""
      ) {
        alert("Please fill out all fields");
        return;
      }

      const res = await fetch("http://localhost:5000/shoplite/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(signinData),
      });

      const token = await res.token;
      console.log(token);

      // log status and attempt to parse JSON body only when present
      console.log("signin response status:", res.status);
      let data = null;
      try {
        const contentType = res.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          data = await res.json();
          console.log("signin response json:", data);
        } else {
          console.log("signin response has no json body");
        }
      } catch (jsonErr) {
        console.log("failed to parse json response:", jsonErr);
      }

      if (!res.ok) {
        const msg = data?.message || `Sign-in failed (status ${res.status})`;
        alert(msg);
        return; // don't clear inputs on failure
      }

      // success — clear inputs and proceed (e.g. redirect or set auth)
      alert(data?.message || "Signed in successfully");
      setSigninData({ username: "", email: "", password: "" });
    } catch (error) {
      console.error("Network or unexpected error:", error);
      alert("Network error — please try again");
    }
  };

  return (
    <>
      <div className="bg-slate-300 w-full flex flex-col mt-10 items-center justify-center p-20">
        <p>SIgn In</p>
        <form
          onSubmit={handleSubmit}
          className="border-sm bg-slate-600 flex flex-col gap-10 p-8 rounded-lg"
        >
          <div className="flex flex-col">
            <label htmlFor="signin-username">UserName</label>
            <input
              id="signin-username"
              value={signinData.username}
              onChange={(e) =>
                setSigninData({ ...signinData, username: e.target.value })
              }
              className="w-full bg-slate-300 rounded-lg p-3"
              type="text"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="signin-email">Email</label>
            <input
              id="signin-email"
              value={signinData.email}
              onChange={(e) =>
                setSigninData({ ...signinData, email: e.target.value })
              }
              className="w-full bg-slate-300 rounded-lg p-3"
              type="email"
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="signin-password">Password</label>
            <input
              id="signin-password"
              value={signinData.password}
              onChange={(e) =>
                setSigninData({ ...signinData, password: e.target.value })
              }
              className="w-full bg-slate-300 rounded-lg p-3"
              type="password"
            />
          </div>
          <div>
            <button
              type="submit"
              className="bg-green-500 p-5 rounded-sm text-white text-bold hover:bg-green-600"
            >
              SignIn
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
