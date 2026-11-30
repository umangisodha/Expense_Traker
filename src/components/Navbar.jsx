import { FaMoon, FaSun } from 'react-icons/fa';
import '../styles/Navbar.css';
import { NavLink, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/TheameContext';

export default function Navbar() {
    const { theame, toggleTheame } = useTheme();

    const navigate = useNavigate();
    const logout = () => {
        localStorage.removeItem('user');
        navigate('/login');
    };

    return (
        <div className='main-container'>
            <div className='nav-container'>
                <div>
                    <h1>ExpenseTracker</h1>
                </div>

                <div className='nav-link'>
                    <ul>
                        <li><NavLink to="/" className="links">Home</NavLink>
                        </li>
                    </ul >

                    <ul>
                        <li><NavLink to="/add-expense" className="links">Add Expense
                        </NavLink></li>
                    </ul>

                    <ul>
                        <li><NavLink to="/expense-items" className="links">Expense Items</NavLink></li>
                    </ul>
                </div>


                <div className='nav-actions'>
                    <button
                        type="button"
                        className='theam-toggle'
                        onClick={toggleTheame}
                        aria-label={`Switch to ${theame === 'light' ? 'dark' : 'light'} mode`}
                        title={`Switch to ${theame === 'light' ? 'dark' : 'light'} mode`}
                    >
                        {theame === 'light' ? <FaMoon /> : <FaSun />}
                    </button>



                    <a href="" className="links logout-btn" onClick={logout}>
                        Logout
                    </a>
                </div>
            </div>
        </div>
    )
}
















































































































