import React, { useState } from 'react'
import "../style/form.scss"
import { useAuth } from '../hooks/useAuth'
import { Link, useNavigate } from 'react-router-dom'

const Login = () => {

    const { loading, handleLogin } = useAuth()


    const [username, setUsername] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        await handleLogin(username, password)

        navigate('/')
    }

    if (loading) {
        return (
            <main>
                <h1>Loading.....</h1>
            </main>
        )
    }


    return (
        <main>
            <div className='form-container'>
                <h2>Login</h2>
                <form onSubmit={handleSubmit}>
                    <input value={username} onChange={(e) => { setUsername(e.target.value) }}
                        type="text" name="username" id="username" placeholder='Enter username' />
                    <input value={password} onChange={(e) => { setPassword(e.target.value) }}
                        type="password" name="password" id="password" placeholder='Enter password' />
                    <button className='button primary-button'>Login</button>
                </form>
                <p>Don't have an account? <Link to={"/register"}>Create One.</Link></p>
            </div>
        </main>
    )
}

export default Login
