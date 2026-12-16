import React from "react";
import Left from "./Left";
import Right from "./Right";

const Page= () => {
  return (
    <div className=" flex items-center gap-10 py-4 px-18 h-[90vh] ">
      <Left/>
      <Right/>
      
    </div>
      
  );
};

export default Page;