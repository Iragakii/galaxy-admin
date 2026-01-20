import type { FormEvent, ChangeEvent } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const ModalLogin = () => {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [error, setError] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const navigate = useNavigate();

  // Demo accounts database
  const demoAccounts = [
    { email: 'admin@galaxypay.edu', password: 'Admin123!', role: 'admin', name: 'Admin User' },
    { email: 'manager@school.edu', password: 'Manager@2024', role: 'manager', name: 'School Manager' },
    { email: 'support@galaxypay.edu', password: 'Support#123', role: 'support', name: 'Support Staff' },
    { email: 'student1@school.edu', password: 'Student123!', role: 'student', name: 'John Smith' },
    { email: 'student2@school.edu', password: 'Student123!', role: 'student', name: 'Emma Johnson' },
  ];

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      const user = demoAccounts.find(
        account => account.email === email && account.password === password
      );

      if (user) {
        // Save to localStorage
        localStorage.setItem('user', JSON.stringify({
          email: user.email,
          name: user.name,
          role: user.role,
          loggedIn: true,
          avatar: user.name.charAt(0)
        }));
        
        // Show success animation
        const modal = document.querySelector('.modal-container');
        modal?.classList.add('animate-success');
        
        // Redirect based on role
        setTimeout(() => {
          if (user.role === 'admin') {
            navigate('/admin/dashboard');
          } else if (user.role === 'student') {
            navigate('/student/dashboard');
          } else {
            navigate('/dashboard');
          }
        }, 1500);
        
      } else {
        setError('Invalid email or password');
        // Shake animation for error
        const modal = document.querySelector('.modal-container');
        modal?.classList.add('animate-shake');
        setTimeout(() => {
          modal?.classList.remove('animate-shake');
        }, 500);
      }
      
      setIsLoading(false);
    }, 1000);
  };

  const handleEmailChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) setError('');
  };

  const handlePasswordChange = (e: ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    if (error) setError('');
  };

  const handleDemoLogin = (demoEmail: string) => {
    const user = demoAccounts.find(account => account.email === demoEmail);
    if (user) {
      setEmail(user.email);
      setPassword(user.password);
      // Auto-submit after a delay for animation
      setTimeout(() => {
        const form = document.querySelector('form');
        const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
        form?.dispatchEvent(submitEvent);
      }, 300);
    }
  };

  const handleForgotPassword = (): void => {
    alert('Password reset feature coming soon!');
  };

  const handleAppleSignIn = (): void => {
    alert('Apple Sign In coming soon!');
  };

  return (
    <div className="modal-container glass-effect animate-fadeInUp">
      {/* Success animation overlay */}
      <div className="success-overlay">
        <div className="success-icon">✓</div>
        <div className="success-text">Login Successful!</div>
      </div>
      
      <div className="modal-header">
        <h2 className="modal-title">Sign In</h2>
        <p className="modal-subtitle">Keep it all together and you'll be fine</p>
      </div>

      <form className="modal-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="email" className="form-label">Email or Phone</label>
          <input
            type="text"
            id="email"
            className="form-input"
            value={email}
            onChange={handleEmailChange}
            placeholder="Enter your email or phone"
            required
            autoComplete="email"
          />
        </div>

        <div className="form-group">
          <div className="password-header">
            <label htmlFor="password" className="form-label">Password</label>
            <button
              type="button"
              className="show-password-btn"
              onClick={() => setShowPassword(!showPassword)}
              tabIndex={-1}
            >
              {showPassword ? 'Hide' : 'Show'}
            </button>
          </div>
          <input
            type={showPassword ? 'text' : 'password'}
            id="password"
            className="form-input"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter your password"
            required
            autoComplete="current-password"
          />
        </div>

        <button
          type="button"
          className="forgot-password-btn"
          onClick={handleForgotPassword}
          tabIndex={-1}
        >
          Forgot Password
        </button>

        {error && (
          <div className="error-message animate-fadeIn">
            <span className="error-icon">⚠️</span>
            {error}
          </div>
        )}

        <button 
          type="submit" 
          className="signin-btn"
          disabled={isLoading}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <span className="animate-spin mr-2">⟳</span>
              Signing in...
            </span>
          ) : (
            <>
             
              Sign In
            </>
          )}
        </button>
      </form>

      <div className="divider">
        <span className="divider-text">or</span>
      </div>

      <button className="apple-signin-btn" onClick={handleAppleSignIn} tabIndex={-1}>
        
        Sign in with Google
      </button>

     

      
    </div>
  );
};

export default ModalLogin;