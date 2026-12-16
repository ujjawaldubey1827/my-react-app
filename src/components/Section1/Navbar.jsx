import React from "react";

const Navbar = () => {
  return (
    <div className='flex items-center justify-between py-10 px-15 '>
      <h4 className='bg-black rounded-full text-white uppercase items-center py-2 px-6'> Target Audience</h4>
      <button className="bg-gray-300 uppercase px-6 py-2 rounded-full tracking-normal">Digital Banking</button>
    </div>
  );
};

export default Navbar;