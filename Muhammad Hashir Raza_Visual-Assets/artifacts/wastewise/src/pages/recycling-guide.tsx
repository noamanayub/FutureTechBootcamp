import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Leaf, Package, FileText, Wine, Cpu, Apple, BoxSelect, CheckCircle2, XCircle, Info } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

const materials = [
  {
    id: 'plastic',
    name: 'Plastic',
    icon: Package,
    color: 'text-blue-500',
    bgColor: 'bg-blue-500/10',
    can: ['Water bottles', 'Milk jugs', 'Detergent bottles', 'Yogurt containers'],
    cannot: ['Plastic bags', 'Cling wrap', 'Styrofoam', 'Bubble wrap', 'Toys'],
    tips: 'Rinse out food residue. Leave caps on bottles. Do not bag recyclables.',
    impact: 'Recycling 1 ton of plastic saves 1,000–2,000 gallons of gasoline and prevents tons of CO2 emissions.'
  },
  {
    id: 'paper',
    name: 'Paper & Cardboard',
    icon: FileText,
    color: 'text-amber-600',
    bgColor: 'bg-amber-600/10',
    can: ['Newspapers', 'Magazines', 'Mail', 'Office paper', 'Clean cardboard'],
    cannot: ['Pizza boxes with grease', 'Paper towels', 'Tissues', 'Wax paper'],
    tips: 'Break down and flatten all cardboard boxes to save space in the bin. Keep paper dry.',
    impact: 'Recycling 1 ton of paper saves 17 mature trees, 7,000 gallons of water, and 4,000 kilowatts of electricity.'
  },
  {
    id: 'glass',
    name: 'Glass',
    icon: Wine,
    color: 'text-cyan-500',
    bgColor: 'bg-cyan-500/10',
    can: ['Clear glass bottles', 'Green glass bottles', 'Brown glass bottles', 'Glass jars'],
    cannot: ['Mirrors', 'Window glass', 'Ceramics', 'Pyrex', 'Light bulbs', 'Drinking glasses'],
    tips: 'Rinse out jars and bottles. You can leave paper labels on. Metal lids should be removed and recycled separately.',
    impact: 'Glass is 100% recyclable and can be recycled endlessly without loss in quality or purity.'
  },
  {
    id: 'metal',
    name: 'Metal',
    icon: BoxSelect,
    color: 'text-slate-500',
    bgColor: 'bg-slate-500/10',
    can: ['Aluminum beverage cans', 'Tin/steel food cans', 'Clean aluminum foil'],
    cannot: ['Aerosol cans', 'Paint cans', 'Motor oil cans', 'Scrap metal', 'Wire hangers'],
    tips: 'Rinse food cans. Push the lid down inside the can. Do not crush aluminum cans if your facility uses automated sorters.',
    impact: 'Recycling an aluminum can saves 95% of the energy required to make the same amount of aluminum from its virgin source.'
  },
  {
    id: 'electronics',
    name: 'Electronics (E-Waste)',
    icon: Cpu,
    color: 'text-indigo-500',
    bgColor: 'bg-indigo-500/10',
    can: ['Laptops', 'Smartphones', 'Tablets', 'Keyboards', 'Monitors', 'Cables'],
    cannot: ['Alkaline batteries (usually trash)', 'Broken CRT monitors (require special handling)'],
    tips: 'E-waste should NEVER go in your curbside bin. Take these to designated e-waste drop-off locations or retailer take-back programs.',
    impact: 'Recycling 1 million laptops saves the energy equivalent to the electricity used by more than 3,500 US homes in a year.'
  },
  {
    id: 'organic',
    name: 'Organics (Compost)',
    icon: Apple,
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-600/10',
    can: ['Fruit & veg scraps', 'Coffee grounds', 'Eggshells', 'Yard trimmings', 'Leaves'],
    cannot: ['Meat', 'Dairy', 'Bones', 'Fats/oils', 'Pet waste', 'Treated wood'],
    tips: 'Keep a small compost caddy in your kitchen. Use compostable bags if required by your municipality.',
    impact: 'Composting organic waste significantly reduces methane emissions from landfills and creates nutrient-rich soil.'
  }
];

export default function RecyclingGuidePage() {
  const [activeId, setActiveId] = useState<string | null>(materials[0].id);

  const activeMaterial = materials.find(m => m.id === activeId);

  return (
    <div className="min-h-screen bg-background py-12">
      <div className="container mx-auto px-4">
        
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary mb-6">
            <Leaf className="h-4 w-4 mr-2" />
            Knowledge is power
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold mb-6">The Ultimate Recycling Guide</h1>
          <p className="text-muted-foreground text-lg">
            Recycling rules can be confusing. We've simplified them so you can dispose of waste properly and maximize your positive environmental impact.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          {/* Sidebar selector */}
          <div className="w-full lg:w-1/3 flex flex-col gap-3">
            {materials.map((mat) => {
              const Icon = mat.icon;
              const isActive = activeId === mat.id;
              
              return (
                <button
                  key={mat.id}
                  onClick={() => setActiveId(mat.id)}
                  className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
                    isActive 
                      ? 'bg-card border-2 border-primary shadow-md translate-x-2' 
                      : 'bg-transparent border-2 border-transparent hover:bg-secondary/50'
                  }`}
                >
                  <div className={`p-3 rounded-lg ${isActive ? mat.bgColor : 'bg-muted'} transition-colors`}>
                    <Icon className={`h-6 w-6 ${isActive ? mat.color : 'text-muted-foreground'}`} />
                  </div>
                  <div>
                    <h3 className={`font-bold ${isActive ? 'text-foreground' : 'text-muted-foreground'}`}>{mat.name}</h3>
                    <p className="text-xs text-muted-foreground hidden sm:block line-clamp-1">{mat.can.slice(0, 2).join(', ')}...</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Details Panel */}
          <div className="w-full lg:w-2/3">
            <AnimatePresence mode="wait">
              {activeMaterial && (
                <motion.div
                  key={activeMaterial.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                  className="h-full"
                >
                  <Card className="h-full border-border shadow-lg overflow-hidden">
                    <div className={`h-32 ${activeMaterial.bgColor} relative overflow-hidden flex items-center justify-center`}>
                      <activeMaterial.icon className={`h-48 w-48 absolute opacity-10 ${activeMaterial.color} -right-10 -bottom-10 rotate-12`} />
                      <h2 className={`font-display text-4xl font-bold ${activeMaterial.color} z-10 drop-shadow-sm`}>
                        {activeMaterial.name}
                      </h2>
                    </div>
                    
                    <CardContent className="p-8">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                        <div>
                          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border">
                            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                            <h3 className="font-bold text-lg">Yes, Please</h3>
                          </div>
                          <ul className="space-y-3">
                            {activeMaterial.can.map((item, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-foreground">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                        
                        <div>
                          <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border">
                            <XCircle className="h-5 w-5 text-destructive" />
                            <h3 className="font-bold text-lg">No, Thanks</h3>
                          </div>
                          <ul className="space-y-3">
                            {activeMaterial.cannot.map((item, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                                <span className="h-1.5 w-1.5 rounded-full bg-destructive mt-1.5 shrink-0" />
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      
                      <div className="bg-secondary/50 rounded-xl p-6 mb-6">
                        <h4 className="font-bold mb-2 flex items-center gap-2">
                          <Info className="h-4 w-4 text-primary" /> Expert Tips
                        </h4>
                        <p className="text-sm leading-relaxed text-muted-foreground">{activeMaterial.tips}</p>
                      </div>
                      
                      <div className="border border-primary/20 bg-primary/5 rounded-xl p-6">
                        <h4 className="font-bold mb-2 text-primary flex items-center gap-2">
                          <Leaf className="h-4 w-4" /> Environmental Impact
                        </h4>
                        <p className="text-sm leading-relaxed text-foreground font-medium">{activeMaterial.impact}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}