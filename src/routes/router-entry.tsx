import { Navigate, useRoutes } from "react-router-dom";
import { publicRoutes } from "./routes";


const RouterEntry = () => {

    const routes = useRoutes([
        ...publicRoutes,
        {
            path: "/*",
            element: <Navigate to={"/"}/>
        }
    ])

    return (
        <>
            {routes}
        </>
    );
}

export default RouterEntry;