import { Link } from "react-router-dom";

export default function Lobby() {
  return (
    <>
      <div className="bg-slate-700 p-7 flex flex-row items-center justify-center sticky gap-10 text-white text-lg w-full">
        <Link to="/signup">Sign Up</Link>
        <Link to="/signin">Sign In</Link>
      </div>
    </>
  );
}
