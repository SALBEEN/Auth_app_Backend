import { Routes, Route } from "react-router-dom";
import Signinform from "../Components/Signinform";
import Signupform from "../Components/Signupform";
import Lobby from "../Pages/Lobby";

export default function AppRoute() {
  return (
    <Routes>
      <Route path="/signin" element={<Signinform />}></Route>
      <Route path="/signup" element={<Signupform />}></Route>
      <Route path="/" element={<Lobby />}></Route>
    </Routes>
  );
}
