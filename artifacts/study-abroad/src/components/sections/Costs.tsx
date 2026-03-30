import React from 'react';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Check, X, Info } from 'lucide-react';

const costItems = [
  { name: "Public University Tuition", euro: "€0", inr: "₹0", type: "per semester" },
  { name: "Blocked Account (Living Cost)", euro: "€11,208", inr: "₹10,20,000", type: "mandatory for visa, returned monthly" },
  { name: "Health Insurance", euro: "€120", inr: "₹11,000", type: "per month" },
  { name: "Flight Tickets", euro: "€500", inr: "₹45,000", type: "one way" },
  { name: "IELTS Exam", euro: "-", inr: "₹16,500", type: "one time" },
  { name: "APS Verification", euro: "-", inr: "₹18,000", type: "one time" },
  { name: "Uni-Assist Application", euro: "€75+€30", inr: "₹10,000", type: "for 2-3 applications" },
  { name: "Visa Fee", euro: "€75", inr: "₹6,800", type: "one time" },
];

export function Costs() {
  return (
    <section id="costs" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-blue-50 rounded-bl-[100%] pointer-events-none" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <AnimatedSection className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-4">
            The <span className="text-primary">Real</span> Cost Breakdown
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Consultants hide costs or inflate them. Here is the exact, transparent breakdown of what you will spend before reaching Germany.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="bg-card rounded-3xl border border-border shadow-xl overflow-hidden">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-secondary/80 p-4 border-b border-border font-semibold text-sm text-muted-foreground uppercase tracking-wider">
            <div className="col-span-6 md:col-span-5 pl-4">Expense Item</div>
            <div className="col-span-6 md:col-span-3 text-right md:text-left">Est. Cost (INR)</div>
            <div className="hidden md:block col-span-4 text-right pr-4">Details</div>
          </div>

          {/* Table Body */}
          <div className="divide-y divide-border">
            {costItems.map((item, index) => (
              <div key={index} className="grid grid-cols-12 p-4 hover:bg-muted/50 transition-colors items-center group">
                <div className="col-span-12 md:col-span-5 pl-4 mb-2 md:mb-0">
                  <span className="font-semibold text-foreground flex items-center gap-2">
                    {item.name}
                    {item.euro === '€0' && <span className="bg-success/10 text-success text-[10px] uppercase px-2 py-0.5 rounded-full font-bold">Free</span>}
                  </span>
                  <span className="text-xs text-muted-foreground md:hidden block mt-1">{item.type}</span>
                </div>
                <div className="col-span-12 md:col-span-3 flex md:block items-center justify-between pl-4 md:pl-0">
                  <span className="font-bold text-primary">{item.inr}</span>
                  <span className="text-xs text-muted-foreground bg-secondary px-2 py-1 rounded md:hidden">{item.euro}</span>
                </div>
                <div className="hidden md:flex col-span-4 justify-end pr-4 text-sm text-muted-foreground items-center gap-2 text-right">
                  {item.euro !== '-' && <span className="bg-secondary px-2 py-1 rounded text-xs mr-2">{item.euro}</span>}
                  {item.type}
                </div>
              </div>
            ))}
          </div>

          {/* Table Footer / Total */}
          <div className="bg-gradient-to-r from-primary to-accent p-6 text-white flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="text-xl font-bold">Total Estimated Budget</h3>
              <p className="text-white/80 text-sm">Including Blocked Account (which is your own money)</p>
            </div>
            <div className="text-3xl font-display font-bold">
              ₹12 - 14 Lakhs
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.4} className="mt-8 flex items-start gap-4 p-4 bg-amber-50 rounded-2xl border border-amber-200">
          <Info className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900 leading-relaxed">
            <strong>Important note about the Blocked Account:</strong> The ₹10.2 Lakhs (€11,208) is NOT a fee. It is your own money deposited into a German bank account to prove you can sustain yourself. It will be returned to you in monthly payouts of €934 once you arrive in Germany.
          </p>
        </AnimatedSection>

      </div>
    </section>
  );
}
