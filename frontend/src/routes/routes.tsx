import { Home } from "@/pages/Home";
import { createBrowserRouter, createRoutesFromElements, Route } from "react-router-dom";

export const routes = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/" element={<Home />}/>
        </>
    )
)