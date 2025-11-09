import React from 'react';
import { Link } from 'react-router-dom';

const Categories = () => {
    return (
        <div className="bg-[#b2ab2b] h-[100vh] flex flex-col justify-center items-center text-[#b2ab2b] gap-30 overflow-y-hidden overflow-x-hidden">
            <div className="w-[90%] flex flex-col justify-center items-center text-[#b2ab2b]">
                <div className="flex flex-col justify-center items-center">
                    <h1 className="font-[OldStandard] text-[#fff873] text-[40px]">CHOOSE THE CATEGORY!</h1>
                    <p className="text-[#f9c449] text-[20px] font-[OldStandard] w-[60%] text-center">
                        Hurry up and pick a category — the hungry kids are about to devour you!
                    </p>
                </div>
            </div>

            <div className='flex justify-center items-center gap-40'>
                {/* Breakfast */}
                <Link to="/breakfast" className="flex flex-col justify-center items-center cursor-pointer group">
                    <img
                        className="w-60 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110"
                        src="/icons/breakfast.svg"
                        alt="Breakfast"
                    />
                    <p className="text-[30px] z-10 text-[#fff873] font-[OldStandard] pt-4 transition-all duration-300 group-hover:text-[#ffffff]">
                        BREAKFAST
                    </p>
                </Link>

                {/* Lunch */}
                <Link to="/lunch" className="flex flex-col justify-center items-center cursor-pointer group">
                    <img
                        className='w-60 transition-all duration-500 group-hover:-rotate-12 group-hover:scale-110'
                        src="/icons/lunch.svg"
                        alt="Lunch"
                    />
                    <p className="text-[30px] z-10 text-[#fff873] font-[OldStandard] pt-4 transition-all duration-300 group-hover:text-[#ffffff]">
                        LUNCH
                    </p>
                </Link>

                {/* Dinner */}
                <Link to="/dinner" className="flex flex-col justify-center items-center cursor-pointer group">
                    <img
                        className="w-60 transition-all duration-500 group-hover:rotate-12 group-hover:scale-110"
                        src="/icons/dinner.svg"
                        alt="Dinner"
                    />
                    <p className="text-[30px] z-10 text-[#fff873] font-[OldStandard] pt-4 text-left transition-all duration-300 group-hover:text-[#ffffff]">
                        DINNER
                    </p>
                </Link>
            </div>
        </div>
    );
};

export default Categories;