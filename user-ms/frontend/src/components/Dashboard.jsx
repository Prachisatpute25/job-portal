import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { jwtDecode } from "jwt-decode";

const Dashboard = () => {
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        if (!token) {
            navigate('/login');
            return;
        }
        try {
            const decoded = jwtDecode(token);
            setUser(decoded);
        } catch (err) {
            localStorage.removeItem('token');
            navigate('/login');
        }
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };

    return (
        <div className="dashboard-container">
            <nav className="navbar">
                <h1>User Service Dashboard</h1>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </nav>
            <div className="content">
                <h2>Welcome, {user?.sub}</h2>
                <div className="user-info">
                   <p><strong>Role:</strong> {user?.authorities || user?.role}</p>
                   <p>You have successfully authenticated with JWT!</p> 
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
