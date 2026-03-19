
import React, { useState, useEffect } from 'react';
// Added Gem to the lucide-react imports
import { X, Mail, CreditCard, MapPin, CheckCircle2, Truck, Smartphone, User, FileText, ChevronRight, Loader2, Sparkles, Utensils, Brain, ArrowRight, Check, UserCheck, Cpu, Gem } from 'lucide-react';
import { buyKitFlow, loginWithGoogle, loginWithEmail } from '../services/firebase';
import { User as FirebaseUser } from '../types';

interface CheckoutFlowProps {
  isOpen: boolean;
  onClose: () => void;
  currentUser: FirebaseUser | null;
  initialPlan?: 'core' | 'plus' | 'elite';
}

type Step = 'plan' | 'auth' | 'payment' | 'shipping' | 'success';

const CheckoutFlow: React.FC<CheckoutFlowProps> = ({ isOpen, onClose, currentUser, initialPlan }) => {
  const [step, setStep] = useState<Step>('plan');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'core' | 'plus' | 'elite'>(initialPlan || 'core');
  
  // Payment State
  const [paymentId, setPaymentId] = useState<string | null>(null);
  
  // Auth State
  const [authMode, setAuthMode] = useState<'selection' | 'email'>('selection');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  // Shipping Form
  const [formData, setFormData] = useState({
    fullName: currentUser?.displayName || '',
    dni: '',
    phone: '',
    address: '',
    district: '',
    city: 'Lima'
  });

  useEffect(() => {
    if (isOpen && initialPlan) {
        setSelectedPlan(initialPlan);
        setStep(currentUser ? 'payment' : 'auth');
    } else if (isOpen) {
        setStep('plan');
    }
  }, [isOpen, initialPlan, currentUser]);

  if (!isOpen) return null;

  const handlePlanContinue = () => { currentUser ? setStep('payment') : setStep('auth'); };

  const handleAuthGoogle = async () => {
    setLoading(true);
    setError(null);
    try { await loginWithGoogle(); } 
    catch (e: any) { setError("Error al autenticar con Google"); } 
    finally { setLoading(false); }
  };

  const handleAuthEmail = async () => {
      setLoading(true);
      setError(null);
      try { await loginWithEmail(email, password); } 
      catch(e: any) { setError("Credenciales incorrectas."); } 
      finally { setLoading(false); }
  };

  const handlePayment = () => {
    setLoading(true);
    setTimeout(() => {
      setPaymentId(`TX-${Date.now()}-${Math.floor(Math.random() * 1000)}`);
      setLoading(false);
      setStep('shipping');
    }, 1500);
  };

  const handleShippingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser || !paymentId) return;
    setLoading(true);
    setError(null);
    try {
        const prices = { core: 679, plus: 1299, elite: 2599 };
        await buyKitFlow(
            currentUser.uid,
            `kit-${selectedPlan}`,
            { amount: prices[selectedPlan], transactionId: paymentId, method: 'Google Pay' },
            formData
        );
        setStep('success');
    } catch (err: any) { setError("Error al procesar el pedido."); } 
    finally { setLoading(false); }
  };

  const renderPlanSelection = () => (
    <div className="space-y-6 animate-fade-in">
      <div className="text-center pb-4">
        <h2 className="text-2xl font-serif text-white mb-2">Elegir Nivel de Optimización</h2>
        <p className="text-gray-500 text-xs font-mono uppercase tracking-widest">IA-First Biotecnología</p>
      </div>

      <div className="space-y-3">
          {[
              { id: 'core', title: 'Gennova Core', price: 'S/ 679', icon: Cpu, color: 'text-gennova-cyan', desc: 'Optimización IA-First.' },
              { id: 'plus', title: 'Gennova Plus', price: 'S/ 1,299', icon: UserCheck, color: 'text-gennova-gold', desc: 'IA + Sesión Experta.' },
              { id: 'elite', title: 'Gennova Elite', price: 'S/ 2,599', icon: Gem, color: 'text-white', desc: 'Transformación 12 meses.' }
          ].map(plan => (
              <div 
                key={plan.id}
                onClick={() => setSelectedPlan(plan.id as any)}
                className={`p-5 rounded-2xl cursor-pointer border transition-all flex items-center justify-between group ${selectedPlan === plan.id ? 'bg-white/10 border-white/40 shadow-xl' : 'bg-black/40 border-white/5 hover:border-white/20'}`}
              >
                  <div className="flex items-center gap-4">
                      <div className={`p-3 rounded-xl bg-black border border-white/10 ${plan.color}`}>
                          <plan.icon size={20} />
                      </div>
                      <div>
                          <h4 className="font-bold text-white text-sm">{plan.title}</h4>
                          <p className="text-[10px] text-gray-500 font-mono uppercase">{plan.desc}</p>
                      </div>
                  </div>
                  <div className="text-right">
                      <span className="block font-bold text-white text-lg">{plan.price}</span>
                      <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${selectedPlan === plan.id ? 'border-gennova-gold bg-gennova-gold' : 'border-gray-700'}`}>
                          {selectedPlan === plan.id && <Check size={10} className="text-black" />}
                      </div>
                  </div>
              </div>
          ))}
      </div>

      <button onClick={handlePlanContinue} className="w-full bg-gennova-gold text-black font-bold py-4 rounded-xl flex items-center justify-center gap-3 hover:brightness-110 transition shadow-lg text-xs uppercase tracking-[0.2em] mt-2">
        CONTINUAR AL PAGO <ChevronRight size={16} />
      </button>
    </div>
  );

  const renderAuth = () => (
    <div className="space-y-6 animate-fade-in text-center">
      <h3 className="text-xl font-bold text-white">Verificar Identidad</h3>
      {error && <p className="text-red-400 text-xs bg-red-900/20 p-2 rounded">{error}</p>}
      {authMode === 'selection' ? (
          <div className="space-y-3">
            <button onClick={handleAuthGoogle} disabled={loading} className="w-full bg-white text-black font-bold py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-gray-200 transition text-xs uppercase tracking-widest">{loading ? <Loader2 className="animate-spin" /> : 'Continuar con Google'}</button>
            <button onClick={() => setAuthMode('email')} disabled={loading} className="w-full bg-transparent border border-gennova-cyan text-gennova-cyan font-bold py-3 rounded-xl flex items-center justify-center gap-3 hover:bg-gennova-cyan/10 transition text-xs uppercase tracking-widest">Usar correo</button>
          </div>
      ) : (
          <div className="space-y-4 text-left">
              <input type="email" placeholder="Correo" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-black border border-white/10 text-white p-3 rounded-lg text-sm focus:border-gennova-gold outline-none" />
              <input type="password" placeholder="Contraseña" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full bg-black border border-white/10 text-white p-3 rounded-lg text-sm focus:border-gennova-gold outline-none" />
              <button onClick={handleAuthEmail} disabled={loading} className="w-full bg-gennova-gold text-black py-3 rounded-lg font-bold text-xs uppercase tracking-widest hover:brightness-110">{loading ? <Loader2 className="animate-spin mx-auto"/> : 'Entrar'}</button>
              <button onClick={() => setAuthMode('selection')} className="w-full text-gray-500 hover:text-white text-xs uppercase tracking-widest font-mono hover:underline">Volver</button>
          </div>
      )}
    </div>
  );

  const renderPayment = () => (
    <div className="space-y-6 animate-fade-in text-center">
       <h3 className="text-xl font-bold text-white">Caja de Pago</h3>
      <div className="bg-black/30 p-6 rounded-2xl border border-white/5">
          <div className="flex justify-between items-center mb-4 text-xs text-gray-400 font-mono uppercase"><span>Plan Seleccionado</span><span>S/ {selectedPlan === 'core' ? '679' : selectedPlan === 'plus' ? '1,299' : '2,599'}</span></div>
          <div className="flex justify-between items-center mb-4 text-xs text-gray-500 font-mono uppercase"><span>Envío Express</span><span className="text-gennova-success">GRATIS</span></div>
          <div className="border-t border-white/10 pt-4 flex justify-between items-center text-white font-bold"><span>Total</span><span className="text-gennova-gold text-2xl font-serif">S/ {selectedPlan === 'core' ? '679' : selectedPlan === 'plus' ? '1,299' : '2,599'}</span></div>
      </div>
      <button onClick={handlePayment} disabled={loading} className="w-full bg-white text-black py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-gray-200 transition font-bold text-sm">
        {loading ? <Loader2 className="animate-spin" /> : <><Smartphone size={18}/> <span className="font-sans text-lg">G Pay</span></>}
      </button>
    </div>
  );

  const renderShipping = () => (
    <form onSubmit={handleShippingSubmit} className="space-y-4 animate-fade-in text-left">
       <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-white mb-2">Logística de Envío</h3>
        <p className="text-gennova-success text-[10px] font-mono uppercase tracking-widest">Pago Autorizado</p>
      </div>
      <div className="space-y-3">
        <input required type="text" className="w-full bg-black border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:border-gennova-gold outline-none" placeholder="Nombres Completos" value={formData.fullName} onChange={(e) => setFormData({...formData, fullName: e.target.value})} />
        <div className="grid grid-cols-2 gap-3">
            <input required type="text" className="w-full bg-black border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:border-gennova-gold outline-none" placeholder="DNI" value={formData.dni} onChange={(e) => setFormData({...formData, dni: e.target.value})} />
            <input required type="tel" className="w-full bg-black border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:border-gennova-gold outline-none" placeholder="Celular" value={formData.phone} onChange={(e) => setFormData({...formData, phone: e.target.value})} />
        </div>
        <input required type="text" className="w-full bg-black border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:border-gennova-gold outline-none" placeholder="Dirección de entrega" value={formData.address} onChange={(e) => setFormData({...formData, address: e.target.value})} />
        <div className="grid grid-cols-2 gap-3">
            <input required type="text" className="w-full bg-black border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:border-gennova-gold outline-none" placeholder="Distrito" value={formData.district} onChange={(e) => setFormData({...formData, district: e.target.value})} />
            <input required type="text" className="w-full bg-black border border-white/10 rounded-lg py-3.5 px-4 text-white text-sm focus:border-gennova-gold outline-none" placeholder="Lima" value={formData.city} onChange={(e) => setFormData({...formData, city: e.target.value})} />
        </div>
      </div>
      <button type="submit" disabled={loading} className="w-full bg-gennova-gold text-black font-bold py-4 rounded-xl flex items-center justify-center gap-2 hover:brightness-110 transition mt-6 text-xs uppercase tracking-widest shadow-xl">
         {loading ? <Loader2 className="animate-spin" /> : 'CONFIRMAR PEDIDO'}
      </button>
    </form>
  );

  const renderSuccess = () => (
    <div className="text-center py-8 animate-fade-in">
        <div className="w-20 h-20 bg-gennova-success/10 rounded-full flex items-center justify-center mx-auto mb-8 border border-gennova-success/30">
            <CheckCircle2 className="text-gennova-success w-10 h-10" />
        </div>
        <h3 className="text-3xl font-bold text-white mb-4">¡Bio-Data Activada!</h3>
        <p className="text-gray-400 text-sm mb-10 px-8 leading-relaxed font-light">Tu Kit Gennova {selectedPlan.toUpperCase()} está en camino.</p>
        <button onClick={onClose} className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-gray-200 transition text-xs uppercase tracking-[0.2em] shadow-lg">ENTRAR AL PORTAL</button>
    </div>
  );

  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md">
      <div className="bg-gennova-elevated border border-white/10 w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-gray-500 hover:text-white z-10 transition-colors"><X size={24} /></button>
        <div className="p-10">
           {step === 'plan' && renderPlanSelection()}
           {step === 'auth' && renderAuth()}
           {step === 'payment' && renderPayment()}
           {step === 'shipping' && renderShipping()}
           {step === 'success' && renderSuccess()}
        </div>
      </div>
    </div>
  );
};

export default CheckoutFlow;
