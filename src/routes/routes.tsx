import type { ReactNode } from "react";
import { IndexPage } from "../pages";
import FileSystem from "@/pages/file-system";

export type RouteDefinition = {
    path?: string;
    element?: ReactNode;
    children?: RouteDefinition[];
};

export const publicRoutes: RouteDefinition[] = [
    {
        path: "/",
        element: <IndexPage/>
    },
    {
        path: "/file-system",
        element: <FileSystem/>
    }
]
