import { useGetUser } from "hooks/user";

function AdminDashboard() {
    const { user } = useGetUser();

    return (
        <div className="mt-5 d-flex align-items-center justify-content-around">
            <h2 className="fw-bolder">{user?.person?.full_name} سلام</h2>
            <h3 className="fw-light">Admin Dashboard</h3>
        </div>
    )
}

export default AdminDashboard