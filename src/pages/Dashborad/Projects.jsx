import { Outlet } from "react-router-dom"
import FormDashboard from "../../components/ui/FormDashboard/FormDashboard"

import TableDashboard from "../../components/ui/TableDashboard/TableDashboard"
export default function Projects() {
    return <section className="py-5">
   
    <Outlet />  
    </section>
}

