import React from "react";
import { useParams } from "react-router-dom";

const User = () => {
  const { userid } = useParams();
  return (
    <div className="bg-gray-700 text-white text-xl lg:text-3xl text-center p-6 lg:p-4 mx-4 lg:mx-0 rounded-lg lg:rounded-none">
      User: {userid}
    </div>
  );
};

export default User;
