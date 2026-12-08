import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Clock, ShieldCheck, Award, Phone, ArrowRight } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface LeadSectionProps {
  formRef: React.RefObject<HTMLDivElement>;
}

export const LeadSection = ({ formRef }: LeadSectionProps) => {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    address: '',
    issue: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error('Failed to submit');
      }
      
      toast({
        title: "Request Sent!",
        description: "A technician will call you shortly at 469-468-9870.",
      });
      
      setFormData({
        firstName: '',
        lastName: '',
        phone: '',
        address: '',
        issue: '',
      });
    } catch (error) {
      toast({
        title: "Something went wrong",
        description: "Please try calling us directly instead.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section ref={formRef} id="contact" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-700 to-blue-500" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-bold text-white mb-6 font-outfit">Get Your Instant <br />Treatment Plan</h2>
            <p className="text-slate-400 text-lg mb-10 leading-relaxed max-w-lg">
              Every home situation is unique. Send us your details and a certified technician will call you within <span className="text-red-600 font-bold italic">60 minutes</span> for a no-obligation quote.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                { icon: Clock, text: '60-Min Response' },
                { icon: ShieldCheck, text: 'Licensed Pros' },
                { icon: Award, text: '100% Guaranteed' },
                { icon: Phone, text: 'Local Dispatch' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10">
                  <div className="w-10 h-10 rounded-lg bg-red-700/10 flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-red-600" />
                  </div>
                  <span className="text-sm font-bold text-white uppercase tracking-wide">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex items-center gap-2 px-4 py-2 rounded-full bg-slate-800 border border-white/10 whitespace-nowrap shadow-xl">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-600 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-red-700"></span>
              </span>
              <span className="text-[10px] font-bold text-white uppercase tracking-widest">Technicians Active in Collin County</span>
            </div>
            
            <Card className="border-0 shadow-2xl bg-white overflow-hidden group">
              <div className="absolute top-0 left-0 w-full h-1 bg-red-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              <CardContent className="p-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">First Name</label>
                      <Input name="firstName" value={formData.firstName} onChange={handleChange} placeholder="Jane" className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:ring-red-700/10 transition-all" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Last Name</label>
                      <Input name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:ring-red-700/10 transition-all" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Phone Number</label>
                    <Input name="phone" value={formData.phone} onChange={handleChange} type="tel" placeholder="(555) 000-0000" className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:ring-red-700/10 transition-all" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Service Address</label>
                    <Input name="address" value={formData.address} onChange={handleChange} placeholder="123 Pest-Free Lane, McKinney, TX" className="h-12 bg-slate-50 border-slate-200 focus:bg-white focus:ring-red-700/10 transition-all" required />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Main Pest Issue</label>
                    <select name="issue" value={formData.issue} onChange={handleChange} className="flex h-12 w-full rounded-md border border-slate-200 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-red-700/20 focus:bg-white transition-all appearance-none cursor-pointer" required>
                      <option value="">Select your concern...</option>
                      <option value="Ants / Roaches">Ants / Roaches</option>
                      <option value="Termites">Termites</option>
                      <option value="Rodents">Rodents</option>
                      <option value="Mosquitoes / Ticks">Mosquitoes / Ticks</option>
                      <option value="General Protection">General Protection</option>
                      <option value="Emergency Service">Emergency Service</option>
                    </select>
                  </div>
                  <Button type="submit" disabled={isSubmitting} className="w-full h-14 bg-red-700 hover:bg-red-800 text-white font-bold text-lg shadow-xl shadow-red-700/20 group relative overflow-hidden disabled:opacity-70">
                    <span className="relative z-10 flex items-center justify-center gap-2">
                      {isSubmitting ? 'Sending...' : 'Get Quote'}
                      {!isSubmitting && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    </span>
                    {!isSubmitting && <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] transition-transform" />}
                  </Button>
                  <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">
                    Secure & Private • Local Experts Only
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
