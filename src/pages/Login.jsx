import { useState } from 'react'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { loginSuccess } from '../redux/authSlice'
import { useNavigate } from 'react-router-dom'
import '../App.css';

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const submit = async () => {
    const res = await axios.post('http://localhost:5000/api/login', {
      email, password
    })
    dispatch(loginSuccess(res.data.token))
    navigate('/dashboard')
  }

  return (
    <>
    <div className="login-container">
  <div className="login-card">
    <h2>Login</h2>
      <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="Email"/>
      <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Password"/>
      <button onClick={submit}>Login</button>
      </div>
</div>
    </>
  )
}
