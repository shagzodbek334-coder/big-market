import React from 'react'
import "./components.css"

function Signup({ setSignup, signup }) {
    const isLogin = true;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <button className="close-btn" onClick={() => {
                    setSignup(false)

                }}>&times;</button>

                <div className="modal-tabs">
                    <span className={`tab ${isLogin ? 'active' : ''}`}>
                        Login
                    </span>
                    <span className="divider">|</span>
                    <span className={`tab ${!isLogin ? 'active' : ''}`}>
                        Register
                    </span>
                </div>

                <p className="modal-subtitle">
                    {isLogin ? 'Enter your username and password to login.' : 'Create an account to start shopping.'}
                </p>

                <form className="auth-form" onSubmit={(e) => e.preventDefault()}>
                    <input type="email" placeholder="almamun_uxui@outlook.com" required />
                    <div className="password-field">
                        <input type="password" placeholder="***********" required />
                        <span className="eye-icon">👁️</span>
                    </div>

                    {isLogin && <a href="#forgot" className="forgot-password">Forgot Password?</a>}

                    <button type="submit" className="submit-btn">
                        {isLogin ? 'Login' : 'Register'}
                    </button>
                </form>

                <div className="social-login">
                    <div className="separator"><span>Or login with</span></div>
                    <button className="social-btn google">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVZEZ6fa7bPwCI4HE5583rhd3qiFNmf6kiPg&s" alt="G" />
                        Login with Google
                    </button>
                    <button className="social-btn facebook">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRtBILdC5ouxGYjeaYJPmVqMsSpsItocXSI5A&s" alt="F" />
                        Login with Facebook
                    </button>
                </div>
            </div>
        </div>
    )
}

export default Signup