export const Footer = () => (
  <footer className="bg-white text-slate-600 pt-20 pb-10 border-t border-slate-200">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-20">
        <div className="col-span-1 md:col-span-2">
          <div className="flex items-center gap-3 mb-6">
            <img src="/texbest-logo.png" alt="Texbest Pest Control" className="h-16 md:h-20 w-auto" />
          </div>
          <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-md">
            Protecting local homes and families for over a decade. We provide modern, scientific pest management solutions that are safe for your family and devastating to pests.
          </p>
        </div>
        <div>
          <h4 className="font-bold text-slate-900 mb-6 uppercase tracking-widest text-sm">Serving Collin County</h4>
          <div className="relative w-full h-72 rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-inner mt-4">
            <iframe 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              scrolling="no" 
              marginHeight={0} 
              marginWidth={0} 
              src="https://maps.google.com/maps?q=Collin%20County%2C%20TX&t=&z=9&ie=UTF8&iwloc=&output=embed"
              className="opacity-90 grayscale-[0.2]"
            />

          </div>
        </div>

      </div>
      <div className="pt-10 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-sm font-medium text-slate-500">
          &copy; {new Date().getFullYear()} Texbest Pest Control. All rights reserved.
        </p>

      </div>
    </div>
  </footer>
);
