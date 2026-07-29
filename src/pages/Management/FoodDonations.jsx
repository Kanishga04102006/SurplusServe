import React, { useState } from 'react';
import { Plus, Trash2, Edit3, MapPin, Clock, Search } from 'lucide-react';

const initialData = [
  { id: 1, name: "Mixed Vegetable Curry", category: "Cooked Meal", quantity: "15 kgs", servings: 40, prepTime: "12:00 PM", expiryTime: "04:00 PM", status: "Available" },
  { id: 2, name: "White Rice", category: "Cooked Meal", quantity: "10 kgs", servings: 40, prepTime: "11:30 AM", expiryTime: "04:00 PM", status: "Available" },
  { id: 3, name: "Apples", category: "Fresh Produce", quantity: "5 kgs", servings: 20, prepTime: "N/A", expiryTime: "Tomorrow", status: "Claimed" },
];

export default function FoodDonations() {
  const [foods, setFoods] = useState(initialData);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newFood, setNewFood] = useState({ name: '', category: 'Cooked Meal', quantity: '', servings: '', prepTime: '', expiryTime: '' });

  const handleDelete = (id) => {
    if(window.confirm("Are you sure you want to delete this food listing?")) {
      setFoods(foods.filter(food => food.id !== id));
    }
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const newEntry = {
      ...newFood,
      id: Date.now(),
      status: "Available"
    };
    setFoods([newEntry, ...foods]);
    setIsAddModalOpen(false);
    setNewFood({ name: '', category: 'Cooked Meal', quantity: '', servings: '', prepTime: '', expiryTime: '' });
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Manage Food Donations</h1>
          <p className="text-dark-muted mt-1">Add, update, or remove surplus food listings.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="bg-primary-600 hover:bg-primary-500 text-white px-4 py-2.5 rounded-xl shadow-lg shadow-primary-500/25 smooth-transition flex items-center gap-2 font-medium"
        >
          <Plus size={18} />
          Add Surplus Food
        </button>
      </div>

      {/* Stats/Filters Bar */}
      <div className="glass-panel p-4 rounded-2xl mb-6 flex justify-between items-center">
        <div className="flex gap-4">
          <div className="bg-dark-bg/50 px-4 py-2 rounded-lg border border-dark-border">
            <span className="text-dark-muted text-sm mr-2">Total Listings:</span>
            <span className="font-bold text-white">{foods.length}</span>
          </div>
          <div className="bg-dark-bg/50 px-4 py-2 rounded-lg border border-dark-border">
            <span className="text-dark-muted text-sm mr-2">Available:</span>
            <span className="font-bold text-primary-500">{foods.filter(f => f.status === 'Available').length}</span>
          </div>
        </div>
        <div className="relative">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-dark-muted" />
          <input 
            type="text" 
            placeholder="Search listings..." 
            className="bg-dark-bg border border-dark-border rounded-xl py-2 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-primary-500 w-64"
          />
        </div>
      </div>

      {/* Food Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {foods.map((food) => (
          <div key={food.id} className="glass-panel p-5 rounded-2xl group hover:border-primary-500/50 smooth-transition flex flex-col">
            <div className="flex justify-between items-start mb-4">
              <div>
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-dark-bg border border-dark-border text-dark-muted mb-2 inline-block">
                  {food.category}
                </span>
                <h3 className="text-lg font-bold text-white leading-tight">{food.name}</h3>
              </div>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                food.status === 'Available' ? 'bg-primary-500/20 text-primary-400' : 'bg-blue-500/20 text-blue-400'
              }`}>
                {food.status}
              </span>
            </div>
            
            <div className="space-y-2 mb-6 flex-1">
              <div className="flex justify-between text-sm">
                <span className="text-dark-muted">Quantity:</span>
                <span className="font-medium text-white">{food.quantity} ({food.servings} servings)</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-muted">Prep Time:</span>
                <span className="font-medium text-white">{food.prepTime}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-dark-muted">Expires:</span>
                <span className="font-medium text-red-400">{food.expiryTime}</span>
              </div>
            </div>

            <div className="flex gap-2 pt-4 border-t border-dark-border mt-auto">
              <button className="flex-1 py-2 bg-dark-bg hover:bg-dark-border text-white text-sm font-medium rounded-lg border border-dark-border smooth-transition flex items-center justify-center gap-2">
                <Edit3 size={16} />
                Edit
              </button>
              <button 
                onClick={() => handleDelete(food.id)}
                className="p-2 bg-dark-bg hover:bg-red-500/20 hover:text-red-400 text-dark-muted hover:border-red-500/50 rounded-lg border border-dark-border smooth-transition flex items-center justify-center"
                title="Delete Listing"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
        {foods.length === 0 && (
          <div className="col-span-full py-12 text-center text-dark-muted border border-dashed border-dark-border rounded-2xl bg-dark-card/50">
            No food listings available. Click "Add Surplus Food" to create one.
          </div>
        )}
      </div>

      {/* Add Food Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-dark-card border border-dark-border w-full max-w-lg rounded-2xl shadow-2xl p-6">
            <h2 className="text-xl font-bold text-white mb-6">Add Surplus Food</h2>
            <form onSubmit={handleAddSubmit} className="space-y-4">
              
              <div>
                <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Food Name</label>
                <input 
                  type="text" 
                  required
                  value={newFood.name}
                  onChange={e => setNewFood({...newFood, name: e.target.value})}
                  className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  placeholder="e.g., Dal Makhani"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Category</label>
                  <select 
                    value={newFood.category}
                    onChange={e => setNewFood({...newFood, category: e.target.value})}
                    className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  >
                    <option>Cooked Meal</option>
                    <option>Fresh Produce</option>
                    <option>Packaged Food</option>
                    <option>Bakery</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Quantity</label>
                  <input 
                    type="text" 
                    required
                    value={newFood.quantity}
                    onChange={e => setNewFood({...newFood, quantity: e.target.value})}
                    className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                    placeholder="e.g., 5 kgs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Servings</label>
                  <input 
                    type="number" 
                    required
                    value={newFood.servings}
                    onChange={e => setNewFood({...newFood, servings: e.target.value})}
                    className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                    placeholder="e.g., 20"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Prep Time</label>
                  <input 
                    type="time" 
                    required
                    value={newFood.prepTime}
                    onChange={e => setNewFood({...newFood, prepTime: e.target.value})}
                    className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-dark-muted mb-1.5 ml-1">Expiry Time</label>
                  <input 
                    type="time" 
                    required
                    value={newFood.expiryTime}
                    onChange={e => setNewFood({...newFood, expiryTime: e.target.value})}
                    className="w-full bg-dark-bg/50 border border-dark-border rounded-xl py-2.5 px-4 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4 mt-2">
                <button 
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 py-2.5 bg-dark-bg hover:bg-dark-border text-white rounded-xl border border-dark-border smooth-transition font-medium"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="flex-1 py-2.5 bg-primary-600 hover:bg-primary-500 text-white rounded-xl shadow-lg shadow-primary-500/25 smooth-transition font-medium"
                >
                  Add Listing
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
