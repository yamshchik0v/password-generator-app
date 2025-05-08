import React from "react"
import Login from "../pages/Login"
interface IRoute {
path: string
component: React.ReactNode
exact: boolean 
}
const routes: IRoute[] = [
    {path: 'login', component: '../pages/Login', exact: true},
    {path: '/', component: '../pages/Login', exact: true},
    
] 
export default routes