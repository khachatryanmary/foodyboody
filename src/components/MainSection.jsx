import React from 'react';

const MainSection = () => {
    return (
        <div className="main-section bg-[#d14c18] flex justify-center items-center flex-col min-h-[100vh] overflow-y-hidden">
           <div className="w-[90%] flex justify-center items-center flex-col  pt-[20px]">
               <div className="w-[90%] bg-[#d14c18] flex flex-col justify-center items-center">
                   <div className="flex flex-col justify-start items-center">
                       <h1 className="font-[OldStandard] text-[#fff873] text-[40px]">NO WORRIES!</h1>
                       <h1 className="text-[#b2ab2b] text-[40px] font-[OldStandard]">I’LL FIND THE MOST DELICIOUS ONE FOR YOU TODAY! </h1>
                       <p className="text-[#f4d68c] font-[OldStandard] w-[60%] text-[25px] text-center pt-[20px]">I’m here to inspire you every day with new ideas for breakfast, lunch, dinner, or any little wish you want to make come true. Ask me, and I’ll bring you the yummiest ideas!</p>
                   </div>

               </div>
               <div className="flex justify-center items-center gap-30">
                   <img className="w-120 h-auto animate-bounce-slow hover:rotate-12 hover:scale-110 transition-all duration-500 cursor-pointer" src="/icons/orange.svg" alt="Orange" />
                   <p className="text-[#fff873] font-[OldStandard] text-[25px] text-center w-[40%]">
                       Choose the category — breakfast, lunch, or dinner — and get ready for the yummiest recipe!
                   </p>
               </div>
               <style jsx>{`
                   @keyframes bounce-slow {
                       0%, 100% {
                           transform: translateY(0);
                       }
                       50% {
                           transform: translateY(-20px);
                       }
                   }
                   .animate-bounce-slow {
                       animation: bounce-slow 2s ease-in-out infinite;
                   }
               `}</style>

           </div>
        </div>
    );
};

export default MainSection;