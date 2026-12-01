import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Building2, ArrowLeft, Mail, Lock, User } from 'lucide-react';
import { cn, Button } from '../../components/common/Button';
import { Logo } from '../../components/common/Logo';

export default function AuthPage() {
  const { role } = useParams();
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const { toast } = useToast();

  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});

  const roleLabels = {
    owner: 'Property Owner',
    tenant: 'Tenant',
    worker: 'Maintenance Worker'
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!isLogin && !formData.name) {
      newErrors.name = 'Name is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      if (isLogin) {
        login(role, formData.email, formData.password);
        toast({ title: 'Login Successful', message: `Welcome back!`, type: 'success' });
      } else {
        signup(role, formData.name, formData.email, formData.password);
        toast({ title: 'Account Created', message: `Welcome to RentFlow!`, type: 'success' });
      }
      navigate(`/${role}/dashboard`);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      
      {/* LEFT SIDE: Brand & Architectural Visualization */}
      <div className="md:w-1/2 lg:w-[55%] relative flex flex-col justify-between p-8 lg:p-16 bg-[#B65F45] overflow-hidden text-[#F5F2EC]">
        
        {/* Architectural abstract background */}
        <div className="absolute inset-0 z-0 opacity-100 overflow-hidden pointer-events-none">
          <div className="absolute -bottom-[10%] -right-[5%] w-[60%] h-[80%] bg-[#69705B] rounded-tl-[100px] shadow-2xl animate-float-slow"></div>
          <div className="absolute bottom-0 right-[40%] w-[40%] h-[50%] bg-[#20211F] rounded-tr-[80px] shadow-2xl animate-float-slow" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-[20%] right-[10%] w-32 h-32 rounded-full border-[12px] border-[#FAD2C6]/80 animate-blob"></div>
          <div className="absolute bottom-0 right-[20%] w-px h-[90%] bg-[#F5F2EC]/20"></div>
          <div className="absolute bottom-[30%] right-0 w-[50%] h-px bg-[#F5F2EC]/20"></div>
          <div className="absolute bottom-[30%] right-[20%] w-3 h-3 rounded-full bg-[#FAD2C6] translate-x-[1px] translate-y-[1px]"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10 cursor-pointer w-fit" onClick={() => navigate('/login')}>
            <div className="bg-[#F5F2EC] p-2 rounded-xl shadow-md">
              <Logo theme="dark" showText={false} iconClassName="h-7 w-7" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-[#F5F2EC]">RentFlow</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold leading-[1.1] mb-6 tracking-tight text-[#F5F2EC]">
            Smart rental<br/>management,<br/>made simple.
          </h1>
        </div>

        <div className="relative z-10 flex-1 flex flex-col justify-center py-12 gap-8">
           <div className="flex flex-col gap-8 max-w-xs">
             <div className="flex items-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
               <div className="h-px w-12 bg-[#FAD2C6]"></div>
               <p className="text-xl font-medium text-[#F5F2EC] tracking-wide">Manage properties.</p>
             </div>
             <div className="flex items-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
               <div className="h-px w-12 bg-[#69705B]"></div>
               <p className="text-xl font-medium text-[#F5F2EC] tracking-wide">Track rent.</p>
             </div>
             <div className="flex items-center gap-6 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
               <div className="h-px w-12 bg-[#20211F]"></div>
               <p className="text-xl font-medium text-[#F5F2EC] tracking-wide">Resolve issues.</p>
             </div>
           </div>
        </div>
        
        <div className="relative z-10">
          {/* Spacer */}
        </div>
      </div>

      {/* RIGHT SIDE: Auth Form */}
      <div className="md:w-1/2 lg:w-[45%] flex items-center justify-center p-6 sm:p-12 lg:p-16 relative bg-white">
        
        {/* Subtle decorative accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] pointer-events-none"></div>
        
        <div className="w-full max-w-md mx-auto relative z-10 animate-fade-in-up">
          
          <button 
            onClick={() => navigate('/login')}
            className="flex items-center gap-2 text-sm font-medium text-secondary hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to roles
          </button>

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-foreground tracking-tight">
              {isLogin ? 'Sign in to your account' : 'Create an account'}
            </h2>
            <p className="text-secondary mt-2 text-lg">
              Continuing as <span className="font-semibold text-primary">{roleLabels[role] || 'User'}</span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            
            {!isLogin && (
              <div className="space-y-1.5">
                <label className="text-sm font-medium text-foreground">Full Name</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <User className="h-5 w-5 text-secondary" />
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className={cn(
                      "block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-shadow",
                      errors.name ? "border-red-300 focus:ring-red-200 focus:border-red-500" : "border-border focus:ring-primary/20 focus:border-primary"
                    )}
                    placeholder="Enter your full name"
                  />
                </div>
                {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-sm font-medium text-foreground">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Mail className="h-5 w-5 text-secondary" />
                </div>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className={cn(
                    "block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-shadow",
                    errors.email ? "border-red-300 focus:ring-red-200 focus:border-red-500" : "border-border focus:ring-primary/20 focus:border-primary"
                  )}
                  placeholder="name@example.com"
                />
              </div>
              {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-foreground">Password</label>
                {isLogin && <a href="#" className="text-sm font-medium text-primary hover:underline">Forgot password?</a>}
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Lock className="h-5 w-5 text-secondary" />
                </div>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className={cn(
                    "block w-full pl-10 pr-3 py-3 border rounded-lg focus:ring-2 focus:outline-none transition-shadow",
                    errors.password ? "border-red-300 focus:ring-red-200 focus:border-red-500" : "border-border focus:ring-primary/20 focus:border-primary"
                  )}
                  placeholder="••••••••"
                />
              </div>
              {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}
            </div>

            <Button type="submit" className="w-full h-12 text-lg mt-2">
              {isLogin ? 'Sign In' : 'Create Account'}
            </Button>
          </form>

          <div className="mt-8 text-center text-sm text-secondary">
            {isLogin ? "Don't have an account? " : "Already have an account? "}
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setErrors({});
              }}
              className="font-semibold text-primary hover:underline"
            >
              {isLogin ? 'Sign up' : 'Sign in'}
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes float-slow {
          0% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
          100% { transform: translateY(0px); }
        }
        .animate-float-slow {
          animation: float-slow 6s ease-in-out infinite;
        }
        
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
