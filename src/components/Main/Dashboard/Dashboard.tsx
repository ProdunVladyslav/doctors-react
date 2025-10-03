import AppointmentSummary from "./AppointmentSummary/AppointmentSummary";
import DoctorStats from "./DoctorStats/DoctorStats";

function Dashboard() {
    return (
        <>
            <h2>Панель керування</h2> 
            <AppointmentSummary></AppointmentSummary>
            <DoctorStats></DoctorStats>
        </>
    );
}

export default Dashboard;