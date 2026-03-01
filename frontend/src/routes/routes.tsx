import { Checkout } from "@/pages/Checkout";
import { Home } from "@/pages/Home";
import { Login } from "@/pages/Login";
import { Register } from "@/pages/Register";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";

export const routes = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/" element={<Home />}/>
            <Route path="/login" element={<Login />}/>
            <Route path="/register" element={<Register />}/>

            <Route path="/checkout" element={<Checkout />}/>
        </>
    )
)