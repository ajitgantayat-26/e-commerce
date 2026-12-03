import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './LoginSignup.css'
import { Mail, User, Lock } from 'lucide-react'

const API_BASE_URL = import.meta.env.DEV ? '' : 'http://localhost:8081'

const LoginSignup = () => {
  const navigate = useNavigate()
  const [action, setAction] = useState('Login')
  const [formData, setFormData] = useState({ username: '', firstName: '', lastName: '', password: '' })
  const [errors, setErrors] = useState({})
  const [apiError, setApiError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [token, setToken] = useState(localStorage.getItem('jwtToken') || '')
  const [firstName, setFirstName] = useState(localStorage.getItem('firstName') || '')
  const [username, setUsername] = useState(localStorage.getItem('username') || '')

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prevData) => ({ ...prevData, [name]: value }))
    setErrors((prevErrors) => ({ ...prevErrors, [name]: '' }))
    setApiError('')
  }

  const validateForm = () => {
    const nextErrors = {}

    if (action === 'Login') {
      if (!formData.username.trim()) {
        nextErrors.username = 'Username is required.'
      } else if (formData.username.trim().length < 3) {
        nextErrors.username = 'Username must be at least 3 characters.'
      }
    } else {
      if (!formData.username.trim()) {
        nextErrors.username = 'Username is required.'
      } else if (formData.username.trim().length < 3) {
        nextErrors.username = 'Username must be at least 3 characters.'
      }

      if (!formData.firstName.trim()) {
        nextErrors.firstName = 'First name is required.'
      } else if (formData.firstName.trim().length < 2) {
        nextErrors.firstName = 'First name must be at least 2 characters.'
      }

      if (!formData.lastName.trim()) {
        nextErrors.lastName = 'Last name is required.'
      } else if (formData.lastName.trim().length < 2) {
        nextErrors.lastName = 'Last name must be at least 2 characters.'
      }
    }

    if (!formData.password) {
      nextErrors.password = 'Password is required.'
    } else if (formData.password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters.'
    }

    return nextErrors
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateForm()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      return
    }

    setApiError('')
    setIsSubmitting(true)

    try {
      const endpoint = action === 'Login' ? '/api/auth/login' : '/api/auth/signup'

      const payload =
        action === 'Login'
          ? {
              username: formData.username,
              password: formData.password,
            }
          : {
              username: formData.username,
              password: formData.password,
              firstName: formData.firstName,
              lastName: formData.lastName,
            }

      const response = await fetch(`${API_BASE_URL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(data.message || (action === 'Login' ? 'Login failed.' : 'Signup failed.'))
      }

      if (action === 'Login') {
        const authToken = data.token || data.jwt || data.accessToken
        const firstName = data.firstName || data.firstName
        const username = data.username || data.username

        if (!authToken) {
          throw new Error('Authentication token not found in response.')
        }

        if (authToken) {
          localStorage.setItem('jwtToken', authToken)
          setToken(authToken)
          localStorage.setItem('firstName', firstName)
          setFirstName(firstName)
          localStorage.setItem('username', username)
          setUsername(username)
        

          const productResponse = await fetch(`${API_BASE_URL}/api/product/all`, {
            method: 'GET',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${authToken}`,
            },
          })

          const productsData = await productResponse.json().catch(() => [])

          if (!productResponse.ok) {
            throw new Error(productsData.message || 'Failed to fetch products.')
          }

          console.log('Products response:', productsData)
        }

        //alert('Login successful!')
        console.log('Login response:', data)
        navigate('/GetAllProducts')
      } else {
        alert('Sign up successful!')
        setFormData({ username: '', firstName: '', lastName: '', password: '' })
        setAction('Login')
      }
    } catch (error) {
      setApiError(error.message || 'Something went wrong.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleActionChange = (nextAction) => {
    setAction(nextAction)
    setErrors({})
    setApiError('')
  }

  return (
    <>
    <div style={{ background: '#0b546a', color: '#fff',fontSize: 'medium',fontFamily: 'Arial, sans-serif',  alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid #ddd' }}
      >Product Service</div>
    <div className='container'>
      <div className='header'>
        <div className='text'>{action}</div>
        <div className='underline'></div>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className='inputs'>
          {action === 'Login' ? (
            <div className='input-group'>
              <div className='input'>
                <User size={20} />
                <input
                  type='text'
                  name='username'
                  placeholder='Username'
                  value={formData.username}
                  onChange={handleChange}
                  aria-invalid={Boolean(errors.username)}
                />
              </div>
              {errors.username && <span className='error'>{errors.username}</span>}
            </div>
          ) : (
            <>
              <div className='input-group'>
                <div className='input'>
                  <User size={20} />
                  <input
                    type='text'
                    name='username'
                    placeholder='Username'
                    value={formData.username}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.username)}
                  />
                </div>
                {errors.username && <span className='error'>{errors.username}</span>}
              </div>

              <div className='input-group'>
                <div className='input'>
                  <User size={20} />
                  <input
                    type='text'
                    name='firstName'
                    placeholder='First Name'
                    value={formData.firstName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.firstName)}
                  />
                </div>
                {errors.firstName && <span className='error'>{errors.firstName}</span>}
              </div>

              <div className='input-group'>
                <div className='input'>
                  <User size={20} />
                  <input
                    type='text'
                    name='lastName'
                    placeholder='Last Name'
                    value={formData.lastName}
                    onChange={handleChange}
                    aria-invalid={Boolean(errors.lastName)}
                  />
                </div>
                {errors.lastName && <span className='error'>{errors.lastName}</span>}
              </div>
            </>
          )}

          <div className='input-group'>
            <div className='input'>
              <Lock size={20} />
              <input
                type='password'
                name='password'
                placeholder='Password'
                value={formData.password}
                onChange={handleChange}
                aria-invalid={Boolean(errors.password)}
              />
            </div>
            {errors.password && <span className='error'>{errors.password}</span>}
          </div>
        </div>

        <div className='submit-container'>
          {action === 'Sign Up' ? null : (
            <div className='forget-password'>
              Forgot Password? <span>Click here</span>
            </div>
          )}

          {apiError && <span className='error api-error'>{apiError}</span>}

          <div className='submit-row'>
            <button
              className={action === 'Login' ? 'submit gray' : 'submit'}
              type='button'
              onClick={() => handleActionChange('Sign Up')}
            >
              Sign Up
            </button>
            <button
              className={action === 'Sign Up' ? 'submit gray' : 'submit'}
              type='button'
              onClick={() => handleActionChange('Login')}
            >
              Login
            </button>
          </div>

          <button className='submit submit-primary' type='submit' disabled={isSubmitting}>
            {isSubmitting ? 'Please wait...' : action === 'Login' ? 'Submit' : 'Create Account'}
          </button>
        </div>
      </form>
    </div>
    </>
  )
}

export default LoginSignup
