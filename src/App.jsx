import React, { useState } from 'react';
import {
  Users,
  Utensils,
  Plus,
  Minus,
  CheckCircle2,
  Trophy,
  Flame,
  ShoppingBasket,
  Clock,
  Music,
  CalendarDays,
  GlassWater,
  ChefHat,
  Heart,
  CheckSquare,
  Sparkles,
  Paintbrush,
  PartyPopper
} from 'lucide-react';

const App = () => {
  const [guests, setGuests] = useState(22);
  const [activeTab, setActiveTab] = useState('itinerary');
  const [checkedItems, setCheckedItems] = useState({});

  const toggleCheck = (id) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  // Scaling Logic
  const totalMeatLbs = (guests * 0.45).toFixed(1);
  const meatPerType = (totalMeatLbs / 3).toFixed(1);

  const recipes = {
    beef: {
      title: "Simple Classic Taco Beef",
      color: "text-orange-600",
      bullet: "bg-orange-600",
      ingredients: [
        `${(guests * 0.15).toFixed(1)} lbs Lean Ground Beef`,
        `${Math.ceil(guests / 15)} Large White Onion(s)`,
        `${Math.ceil(guests / 8)} Garlic Cloves`,
        `${(guests * 1).toFixed(0)} tbsp Chili Powder`,
        `${(guests * 0.15).toFixed(1)} cups Beef Broth`,
      ],
      steps: [
        "Brown beef and onion in a large pot until no longer pink.",
        "Drain fat; stir in minced garlic and dry spices.",
        "Add beef broth and simmer for 10 minutes.",
        "Keep warm in slow cooker for serving."
      ]
    },
    chicken: {
      title: "Smoky Chipotle Lime Chicken",
      color: "text-red-600",
      bullet: "bg-red-600",
      ingredients: [
        `${(guests * 0.15).toFixed(1)} lbs Chicken Breast/Thighs`,
        "7oz Can Chipotle in Adobo",
        "3 Lime(s), juiced",
        "1 tbsp Honey",
        "1 tbsp Garlic Powder",
      ],
      steps: [
        "Mince chipotles; mix with juice, honey, and spices.",
        "Place chicken in slow cooker; pour mixture over.",
        "Cook on low for 5-6 hours.",
        "Shred and toss in juices before serving."
      ]
    },
    pork: {
      title: "Salsa Verde Pork",
      color: "text-green-600",
      bullet: "bg-green-600",
      ingredients: [
        `${(guests * 0.15).toFixed(1)} lbs Pork Shoulder`,
        "24oz Jar of Salsa Verde",
        "1 Onion, quartered",
        "2 tsp Dried Oregano",
      ],
      steps: [
        "Cut pork into chunks; season with salt, pepper, oregano.",
        "Place in slow cooker with salsa and onion.",
        "Cook on low for 8-10 hours.",
        "Shred and stir back into green juices."
      ]
    },
    rice: {
      title: "Cilantro Lime Rice",
      color: "text-indigo-600",
      bullet: "bg-indigo-600",
      ingredients: [
        `${(guests / 5.5).toFixed(1)} cups Basmati Rice`,
        `${(guests / 2.7).toFixed(1)} cups Chicken Broth`,
        "2 Limes (Zest + Juice)",
        "1 bunch Fresh Cilantro",
      ],
      steps: [
        "Rinse rice until clear.",
        "Sauté in butter 2 mins; add broth and salt.",
        "Simmer covered 15 mins; sit for 5 mins.",
        "Fluff and fold in lime and cilantro."
      ]
    },
    corn: {
      title: "Mexican Street Corn (Esquites)",
      color: "text-yellow-600",
      bullet: "bg-yellow-600",
      ingredients: [
        `${Math.ceil(guests / 6)} lbs Frozen Sweet Corn`,
        "1/2 cup Mexican Crema",
        "1/2 cup Crumbled Cotija Cheese",
        "Tajin or Chili Powder",
      ],
      steps: [
        "Char corn in a large skillet until golden.",
        "Stir in crema, cotija, and Tajin.",
        "Season with lime juice and cilantro.",
        "Keep warm for serving."
      ]
    },
    extras: {
      title: "The Extras & Garnishes",
      color: "text-pink-600",
      bullet: "bg-pink-600",
      ingredients: [
        "Red Onions + Apple Cider Vinegar",
        "Chipotle in Adobo + Crema",
        "Black Beans + Cumin + Garlic",
        "Radishes, Cabbage, & Jalapeños",
        "Limes & Fresh Cilantro"
      ],
      steps: [
        "Pickled Onions: Slice red onions thin. Submerge in ACV with 1 tsp sugar/salt for 2+ hours.",
        "Chipotle Crema: Blend 1 chipotle pepper with the crema bottle (for the smoky chicken).",
        "Black Beans: Simmer canned beans with a splash of broth, garlic, and cumin.",
        "Veggie Prep: Shred cabbage fine; slice radishes into matchsticks or thin rounds.",
        "The Bar: Arrange cheese, salsas, and limes in small bowls at the end of the line."
      ]
    }
  };

  const shoppingCategories = [
    {
      name: "Proteins",
      items: [
        { name: "Lean Ground Beef", qty: `${meatPerType} lbs` },
        { name: "Chicken Breast/Thighs", qty: `${meatPerType} lbs` },
        { name: "Pork Shoulder (Butt)", qty: `${(parseFloat(meatPerType) + 0.5).toFixed(1)} lbs` }
      ]
    },
    {
      name: "Produce",
      items: [
        { name: "White Onions", qty: Math.ceil(guests / 5) },
        { name: "Red Onions (for pickling)", qty: 2 },
        { name: "Heads of Garlic", qty: 3 },
        { name: "Limes (Meat, Rice, Corn, Garnish)", qty: Math.ceil(guests / 1.1) },
        { name: "Bunches Fresh Cilantro", qty: 4 },
        { name: "Large Avocados", qty: Math.ceil(guests / 3) },
        { name: "Head of Cabbage or Romaine", qty: 1 },
        { name: "Bunch of Radishes", qty: 1 },
        { name: "Roma Tomatoes", qty: 6 },
        { name: "Fresh Jalapeños", qty: 2 }
      ]
    },
    {
      name: "Dairy & Chilled",
      items: [
        { name: "Monterey Jack (Shredded)", qty: "1 lb" },
        { name: "Cotija Cheese (Wedge)", qty: "2 cups" },
        { name: "Mexican Crema", qty: "1 bottle" },
        { name: "Butter (for rice)", qty: "1 stick" },
        { name: "Chipotle Crema", qty: "1 container" }
      ]
    },
    {
      name: "Pantry & Freezer",
      items: [
        { name: "Frozen Sweet Corn", qty: `${Math.ceil(guests / 6)} lbs` },
        { name: "Rice (Basmati/Long Grain)", qty: `${(guests / 5.5).toFixed(1)} cups` },
        { name: "Salsa Verde", qty: "2 Large Jars" },
        { name: "Salsa Roja", qty: "2 Jars" },
        { name: "Chipotle in Adobo", qty: "1 can" },
        { name: "Beef Broth", qty: "1 small carton" },
        { name: "Chicken Broth", qty: "1-2 cartons" },
        { name: "Black Beans", qty: "3 cans" },
        { name: "Apple Cider Vinegar", qty: "1 bottle" },
        { name: "Honey", qty: "1 small bottle" }
      ]
    },
    {
      name: "Bakery & Supplies",
      items: [
        { name: "Tortillas (Street Taco size)", qty: Math.ceil(guests * 4.5) },
        { name: "Tortilla Chips", qty: "3-4 Large Bags" },
        { name: "Bags of Ice", qty: "3 Large" },
        { name: "Beverages (Water/Soda/Beer)", qty: "Stocked" },
        { name: "Sturdy Plates & Napkins", qty: "1 pack" },
        { name: "Serving Utensils", qty: "6-8 total" },
        { name: "Balloon Arch Kit & Pump", qty: "1 kit" }
      ]
    }
  ];

  const prepNightBefore = [
    { time: "7:00 PM", task: "Assemble Balloon Arch & Hang", icon: PartyPopper },
    { time: "8:00 PM", task: "Set up the 'Whitney Trivia'", icon: Trophy },
    { time: "8:30 PM", task: "Table Layout: Runners, napkins, and serving dishes in place", icon: Paintbrush },
    { time: "9:00 PM", task: "Clear & Wipe all surfaces; Clean slow cookers", icon: Sparkles }
  ];

  const prepDayOf = [
    { time: "9:00 AM", task: "Final Grocery Run (Freshness check)", icon: ShoppingBasket },
    { time: "10:00 AM", task: "Start Salsa Verde Pork on LOW (8-10 hour cook)", icon: Clock },
    { time: "1:00 PM", task: "Prep Cold Bar: Slice veggies, Pickled Onions, & Chipotle Crema", icon: Utensils },
    { time: "2:00 PM", task: "Start Chipotle Chicken on LOW (5-6 hour cook)", icon: Clock },
    { time: "4:30 PM", task: "Brown Beef, Cook Rice, & Simmer Black Beans", icon: Flame },
    { time: "5:00 PM", task: "Char Corn & mix Esquites; Prep Guacamole", icon: Utensils },
    { time: "5:30 PM", task: "Ice the Drinks & Start the Party Playlist", icon: Music }
  ];

  const partyItinerary = [
    { time: "6:00 PM", task: "Arrivals & Cocktails", desc: "Guests arrive, chips & salsa out, drinks flowing.", icon: GlassWater },
    { time: "6:30 PM", task: "Taco Bar is Open!", desc: "Self-serve dinner begins while food is hottest.", icon: Utensils },
    { time: "7:45 PM", task: "Whitney Trivia", desc: "Storytelling session based on the fact cards.", icon: Trophy },
    { time: "8:30 PM", task: "Cake & Dancing", desc: "Birthday cake followed by Whitney's favorite tunes.", icon: Music },
    { time: "Late Night", task: "The After-Party", desc: "Coffee, leftover tacos, and winding down.", icon: Heart }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans p-4 md:p-8">
      <header className="max-w-6xl mx-auto mb-8 text-center">
        <div className="inline-block bg-pink-100 text-pink-600 px-4 py-1 rounded-full text-xs font-black mb-4 uppercase tracking-widest">
          Whitney's Birthday Bash
        </div>
        <h1 className="text-4xl md:text-5xl font-black mb-2 tracking-tight text-slate-900">Celebration Hub</h1>
        <p className="text-slate-500 text-lg font-medium italic">Planning for {guests} guests</p>
      </header>

      {/* Navigation */}
      <div className="max-w-6xl mx-auto mb-8 border-b border-slate-200">
        <div className="flex gap-10 overflow-x-auto pb-1 no-scrollbar">
          {[
            { id: 'itinerary', label: 'Timeline & Schedule', icon: CalendarDays },
            { id: 'menu', label: 'The Recipes', icon: ChefHat },
            { id: 'checklist', label: 'Shopping List', icon: ShoppingBasket }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`pb-4 text-sm font-black flex items-center gap-2 whitespace-nowrap transition-all uppercase tracking-widest ${activeTab === tab.id
                  ? 'text-pink-600 border-b-2 border-pink-600'
                  : 'text-slate-400 hover:text-slate-600'
                }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      <main className="max-w-6xl mx-auto pb-24">
        {activeTab === 'itinerary' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Prep Section */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-indigo-50 rounded-2xl text-indigo-600">
                    <Paintbrush size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-800">Pre-Party Prep</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">The Night Before</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {prepNightBefore.map((step, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-indigo-500 transition-colors">
                          <step.icon size={20} />
                        </div>
                        {i !== prepNightBefore.length - 1 && <div className="w-px h-full bg-slate-100 my-2" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-xs font-black text-indigo-500 uppercase mb-1">{step.time}</p>
                        <p className="text-sm font-bold text-slate-700 leading-tight">{step.task}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-orange-50 rounded-2xl text-orange-600">
                    <ChefHat size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-slate-800">Kitchen Prep</h3>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Party Day</p>
                  </div>
                </div>
                <div className="space-y-6">
                  {prepDayOf.map((step, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 group-hover:text-orange-500 transition-colors">
                          <step.icon size={20} />
                        </div>
                        {i !== prepDayOf.length - 1 && <div className="w-px h-full bg-slate-100 my-2" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-xs font-black text-orange-500 uppercase mb-1">{step.time}</p>
                        <p className="text-sm font-bold text-slate-700 leading-tight">{step.task}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Event Night Itinerary */}
            <div className="bg-slate-900 p-8 rounded-[32px] text-white shadow-xl h-fit relative overflow-hidden">
              <div className="relative z-10">
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-3 bg-pink-500/20 rounded-2xl text-pink-400">
                    <GlassWater size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-black text-white">Party Schedule</h3>
                    <p className="text-xs font-bold text-pink-400 opacity-80 uppercase tracking-widest">Evening Flow</p>
                  </div>
                </div>
                <div className="space-y-8">
                  {partyItinerary.map((event, i) => (
                    <div key={i} className="flex gap-4 group">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-pink-400">
                          <event.icon size={20} />
                        </div>
                        {i !== partyItinerary.length - 1 && <div className="w-px h-full bg-white/10 my-2" />}
                      </div>
                      <div className="pb-4">
                        <p className="text-xs font-black text-pink-400 uppercase mb-1">{event.time}</p>
                        <p className="text-lg font-black text-white leading-tight mb-1">{event.task}</p>
                        <p className="text-xs text-white/50 font-medium leading-relaxed">{event.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="absolute top-0 right-0 p-10 opacity-10">
                <CalendarDays size={180} />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'menu' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {Object.entries(recipes).map(([key, recipe]) => (
              <div key={key} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col hover:border-pink-100 transition-all">
                <h3 className={`text-xl font-black mb-4 ${recipe.color} flex items-center gap-2`}>
                  {key === 'extras' ? <Sparkles size={18} /> : <div className={`w-2 h-2 ${recipe.bullet} rounded-full`} />}
                  {recipe.title}
                </h3>
                <div className="mb-6 flex-grow">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">
                    {key === 'extras' ? 'Key Items Used' : 'Ingredients'}
                  </h4>
                  <ul className="space-y-2">
                    {recipe.ingredients.map((ing, i) => (
                      <li key={i} className="text-slate-700 text-sm flex items-start gap-2 leading-tight">
                        <span className={`${recipe.color} opacity-40 font-bold`}>•</span> {ing}
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="pt-4 border-t border-slate-50">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase mb-3 tracking-widest">Steps / Prep</h4>
                  <ol className="space-y-3">
                    {recipe.steps.map((step, i) => (
                      <li key={i} className="text-slate-600 text-xs leading-relaxed flex gap-2">
                        <span className="font-bold text-slate-300 shrink-0">{i + 1}.</span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'checklist' && (
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
                <div>
                  <h3 className="text-2xl font-black">Shopping List</h3>
                  <p className="text-slate-500 text-sm font-medium">Scaled for {guests} guests</p>
                </div>
                <div className="bg-green-50 text-green-700 px-5 py-2 rounded-2xl text-xs font-black flex items-center gap-2 border border-green-100">
                  <CheckSquare size={16} />
                  {Object.values(checkedItems).filter(Boolean).length} / {shoppingCategories.reduce((acc, cat) => acc + cat.items.length, 0)} ITEMS
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                {shoppingCategories.map((category) => (
                  <div key={category.name} className="flex flex-col">
                    <h4 className="text-[10px] font-black text-slate-400 uppercase mb-5 tracking-widest border-b border-slate-50 pb-2">
                      {category.name}
                    </h4>
                    <div className="space-y-4">
                      {category.items.map((item) => {
                        const itemId = `${category.name}-${item.name}`;
                        return (
                          <div key={itemId} className="flex items-start gap-3 cursor-pointer group" onClick={() => toggleCheck(itemId)}>
                            <div className={`w-5 h-5 mt-0.5 rounded-lg border-2 flex items-center justify-center transition-all shrink-0 ${checkedItems[itemId] ? 'bg-indigo-500 border-indigo-500' : 'border-slate-200 group-hover:border-indigo-300'}`}>
                              {checkedItems[itemId] && <CheckCircle2 size={12} className="text-white" />}
                            </div>
                            <div className="flex flex-col leading-tight">
                              <span className={`text-sm font-bold transition-all ${checkedItems[itemId] ? 'text-slate-300 line-through' : 'text-slate-800'}`}>
                                {item.name}
                              </span>
                              {!checkedItems[itemId] && (
                                <span className="text-[10px] text-indigo-500 font-bold uppercase tracking-tighter">
                                  Need: {item.qty}
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 mb-20">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center">
          <Users className="text-pink-500 mb-2" size={24} />
          <span className="text-slate-400 text-xs font-black uppercase tracking-widest">Party Size</span>
          <div className="flex items-center gap-6 mt-2">
            <button onClick={() => setGuests(Math.max(1, guests - 1))} className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-full border border-slate-200 transition-all text-slate-400">
              <Minus size={16} />
            </button>
            <span className="text-3xl font-black">{guests}</span>
            <button onClick={() => setGuests(guests + 1)} className="w-8 h-8 flex items-center justify-center hover:bg-slate-100 rounded-full border border-slate-200 transition-all text-slate-400">
              <Plus size={16} />
            </button>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
          <Utensils className="text-slate-400 mb-2" size={24} />
          <span className="text-slate-400 text-xs font-black uppercase tracking-widest">Recipes Ready</span>
          <span className="text-2xl font-black mt-1">6 Components</span>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
          <Heart className="text-pink-400 mb-2" size={24} />
          <span className="text-slate-400 text-xs font-black uppercase tracking-widest">Host Mode</span>
          <span className="text-2xl font-black mt-1 text-pink-500 italic">Activated</span>
        </div>
      </div>
    </div>
  );
};

export default App;