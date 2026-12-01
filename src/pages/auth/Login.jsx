import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Building2, Home, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react';
import { cn, Button } from '../../components/common/Button';
import { Logo } from '../../components/common/Logo';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [selectedRole, setSelectedRole] = useState(null);

  const handleContinue = () => {
    if (selectedRole) {
      navigate(`/auth/${selectedRole}`);
    }
  };

  const roles = [
    { 
      id: 'owner', 
      title: 'Property Owner', 
      desc: 'Manage properties, tenants and rent', 
      icon: Building2 
    },
    { 
      id: 'tenant', 
      title: 'Tenant', 
      desc: 'View rent, bills and submit complaints', 
      icon: Home 
    },
    { 
      id: 'worker', 
      title: 'Maintenance Worker', 
      desc: 'Manage assigned maintenance tasks', 
      icon: Wrench 
    },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-background">
      
      {/* LEFT SIDE: Brand & Architectural Visualization */}
      <div className="md:w-1/2 lg:w-[55%] relative flex flex-col justify-between p-8 lg:p-16 bg-[#B65F45] overflow-hidden text-[#F5F2EC]">
        
        {/* Architectural abstract background */}
        <div className="absolute inset-0 z-0 opacity-100 overflow-hidden pointer-events-none">
          {/* Main building block */}
          <div className="absolute -bottom-[10%] -right-[5%] w-[60%] h-[80%] bg-[#69705B] rounded-tl-[100px] shadow-2xl animate-float-slow"></div>
          {/* Secondary building block */}
          <div className="absolute bottom-0 right-[40%] w-[40%] h-[50%] bg-[#20211F] rounded-tr-[80px] shadow-2xl animate-float-slow" style={{ animationDelay: '1s' }}></div>
          {/* Accent geometric shape */}
          <div className="absolute top-[20%] right-[10%] w-32 h-32 rounded-full border-[12px] border-[#FAD2C6]/80 animate-blob"></div>
          {/* Architectural lines */}
          <div className="absolute bottom-0 right-[20%] w-px h-[90%] bg-[#F5F2EC]/20"></div>
          <div className="absolute bottom-[30%] right-0 w-[50%] h-px bg-[#F5F2EC]/20"></div>
          {/* Small dot accent */}
          <div className="absolute bottom-[30%] right-[20%] w-3 h-3 rounded-full bg-[#FAD2C6] translate-x-[1px] translate-y-[1px]"></div>
        </div>

        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="bg-[#F5F2EC] p-2 rounded-xl shadow-md">
              <Logo theme="dark" showText={false} iconClassName="h-7 w-7" />
            </div>
            <span className="font-bold text-2xl tracking-tight text-[#F5F2EC]">RentFlow</span>
          </div>
          <h1 className="text-4xl lg:text-6xl font-bold leading-[1.1] mb-6 tracking-tight text-[#F5F2EC]">
            Smart rental<br/>management,<br/>made simple.
          </h1>
        </div>

        {/* Abstract Architectural Visual + Features */}
        <div className="relative z-10 flex-1 flex flex-col justify-center py-12 gap-8">
           {/* Floating feature tags */}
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
          {/* Spacer to maintain flex layout */}
        </div>
      </div>

      {/* RIGHT SIDE: Login / Role Selection */}
      <div className="md:w-1/2 lg:w-[45%] flex items-center justify-center p-6 sm:p-12 lg:p-16 relative bg-white">
        
        {/* Subtle decorative accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] pointer-events-none"></div>
        
        <div className="w-full max-w-md mx-auto space-y-8 relative z-10 animate-fade-in-up">
          <div>
            <h2 className="text-3xl font-bold text-foreground tracking-tight">Get started</h2>
            <p className="text-secondary mt-2 text-lg">Choose your role to continue</p>
          </div>

          <div className="space-y-4">
            {roles.map((role) => {
              const isSelected = selectedRole === role.id;
              
              return (
                <button
                  key={role.id}
                  onClick={() => setSelectedRole(role.id)}
                  className={cn(
                    "w-full flex items-start gap-4 p-5 rounded-xl transition-all duration-300 text-left relative overflow-hidden group border",
                    isSelected 
                      ? "bg-primary/5 border-primary shadow-md transform -translate-y-1" 
                      : "bg-white border-border shadow-sm hover:border-primary/50 hover:shadow-md hover:-translate-y-1"
                  )}
                >
                  <div className={cn(
                    "p-3 rounded-lg transition-colors duration-300 relative z-10",
                    isSelected ? "bg-primary text-white" : "bg-background text-secondary group-hover:text-primary group-hover:bg-primary/10"
                  )}>
                    <role.icon className="h-6 w-6" />
                  </div>
                  
                  <div className="flex-1 relative z-10">
                    <h3 className={cn(
                      "font-semibold text-lg transition-colors duration-300",
                      isSelected ? "text-primary" : "text-foreground"
                    )}>
                      {role.title}
                    </h3>
                    <p className="text-sm text-secondary mt-1">{role.desc}</p>
                  </div>

                  <div className={cn(
                    "absolute top-1/2 -translate-y-1/2 right-5 transition-all duration-300 z-10",
                    isSelected ? "opacity-100 scale-100 text-primary" : "opacity-0 scale-50"
                  )}>
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  
                  {/* Subtle active background effect */}
                  <div className={cn(
                    "absolute inset-0 bg-primary/5 transform origin-left transition-transform duration-300 ease-out",
                    isSelected ? "scale-x-100" : "scale-x-0"
                  )}></div>
                </button>
              );
            })}
          </div>

          <div className="pt-4">
            <Button 
              className="w-full h-14 text-lg font-semibold gap-2 transition-all duration-300"
              disabled={!selectedRole}
              onClick={handleContinue}
              variant={selectedRole ? 'primary' : 'outline'}
            >
              Continue
              <ArrowRight className={cn(
                "h-5 w-5 transition-transform duration-300",
                selectedRole ? "translate-x-1" : ""
              )} />
            </Button>
          </div>
        </div>
      </div>

      {/* Global styles for this page's specific subtle animations */}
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
        .animation-delay-2000 {
          animation-delay: 2s;
        }

        @keyframes pulse-subtle {
          0%, 100% { opacity: 1; border-color: rgba(221, 216, 207, 1); }
          50% { opacity: 0.85; border-color: rgba(182, 95, 69, 0.3); }
        }
        .animate-pulse-subtle {
          animation: pulse-subtle 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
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
