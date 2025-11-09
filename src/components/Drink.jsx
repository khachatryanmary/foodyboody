import React from 'react';

const Drink = () => {
    return (
        <div className="flex flex-col justify-center items-center bg-[#79323e] h-[100vh]">
            <div className="flex flex-col justify-center items-center w-[90%]">
                <h1 className="font-[OldStandard] text-[#fff873] text-[40px]">MY BAD, I THINK YOU NEED TO GRAB A DRINK!</h1>
                <p className="text-[#ffcec7] font-[OldStandard] text-[20px] w-[30%] text-center">This is the best way to stay fresh and enjoy your free time!</p>
            </div>
            <div className="flex justify-center items-center gap-70 pt-20">
                <div className="flex flex-col justify-center items-center cursor-pointer group">
                    <img className="w-50 transition-all duration-500  group-hover:scale-110 group-hover:rotate-12 " src="/icons/coffee.svg" alt=""/>
                    <p className="text-[30px] z-10 text-[#fff873] font-[OldStandard] pt-4 transition-all duration-300 group-hover:text-[#ffffff]">COFFEE</p>
                </div>
                <div className="flex flex-col justify-center items-center cursor-pointer group">
                    <img className="w-50 transition-all duration-500  group-hover:scale-110 group-hover:-rotate-12 " src="/icons/strawberryDrink.svg" alt=""/>
                    <p className="text-[30px] z-10 text-[#fff873] font-[OldStandard] pt-4 transition-all duration-300 group-hover:text-[#ffffff]">OTHER DRINKS</p>
                </div>

            </div>
        </div>
    );
};

export default Drink;