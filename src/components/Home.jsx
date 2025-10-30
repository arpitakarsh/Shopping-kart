import React from 'react';


const Home = () => {
  return (
    
    <div className="min-h-[90vh] bg-gray-50 flex items-center justify-center p-4">
      
    
      <div className="text-center p-12 bg-white shadow-2xl rounded-xl max-w-2xl w-full">
        
     
        <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">
          Welcome to the Store!
        </h1>
        
       
        <p className="text-xl text-gray-600 mb-8">
          Your one-stop shop for everything you need.
        </p>
        
  
        <p className="text-lg text-gray-500 mb-10">
          Use the navigation links above to explore our products or check your cart.
        </p>
        
  
        <div className="inline-block px-6 py-3 bg-indigo-100 text-indigo-800 font-bold text-lg rounded-full shadow-lg">
          Start Your Shopping Adventure
        </div>
      </div>
    </div>
  );
};

export default Home;
