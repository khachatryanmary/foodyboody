import React from 'react';

const Dessert = () => {
    return (
        <div className="flex flex-col justify-center items-center bg-[#4ba841] h-[100vh]">
            <div className="flex flex-col justify-center items-center w-[90%]">
                    <h1 className="font-[OldStandard] text-[#fff873] text-[40px]">OR DOES YOUR HEART WISH FOR SOME DESSERT?</h1>
                <p className="text-[#ffcec7] font-[OldStandard] text-[20px] w-[30%] text-center">Craving something sweet?
                    Take the risk and make it yourself!</p>
            </div>
            <div className="flex flex-col justify-center items-center cursor-pointer group">
                <img className="w-60 transition-all duration-500  group-hover:scale-110" src="/icons/dessert.svg" alt=""/>
                <p className="text-[30px] z-10 text-[#fff873] font-[OldStandard] pt-4 transition-all duration-300 group-hover:text-[#ffffff]">DESSERT</p>
            </div>
        </div>
    );
};

export default Dessert;