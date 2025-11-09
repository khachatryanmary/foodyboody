import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainSection from "./components/MainSection.jsx";
import Categories from "./components/Categories.jsx";
import Dessert from "./components/Dessert.jsx";
import Drink from "./components/Drink.jsx";
import Breakfast from "./components/Breakfast.jsx";  // Create this
import Lunch from "./components/Lunch.jsx";          // Create this
import Dinner from "./components/Dinner.jsx";        // Create this

const App = () => {
    return (
        <Router>
            <div>
                <Routes>
                    {/* Home Route */}
                    <Route path="/" element={
                        <>
                            <MainSection />
                            <Categories />
                            <Dessert />
                            <Drink />
                        </>
                    } />

                    {/* Category Routes */}
                    <Route path="/breakfast" element={<Breakfast />} />
                    <Route path="/lunch" element={<Lunch />} />
                    <Route path="/dinner" element={<Dinner />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;