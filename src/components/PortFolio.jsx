import React from "react";
import js from "../../public/javascript.png";
import python from "../../public/css.jpg";
import reactjs from "../../public/reactjs.png";
import nodejs from "../../public/html.png";

function PortFolio() {
  const cardItem = [
    {
      id: 1,
      logo: nodejs,
      name: "HTML",
    },
    {
      id: 2,
      logo: python,
      name: "CSS",
    },
    {
      id: 3,
      logo: js,
      name: "Javascript",
    },
    {
      id: 4,
      logo: reactjs,
      name: "ReactJS",
    },
    {
      id: 5,
      logo: python,
      name: "Python",
    },
    {
      id: 6,
      logo: python,
      name: "Django",
    },
  ];

  return (
    <div
      name="Portfolio"
      className="max-w-screen-2xl container mx-auto px-4 md:px-10 mt-10"
    >
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-5">Project</h1>

        {/* Grid updated with justify-center */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 justify-center">
          {cardItem.map(({ id, logo, name }) => (
            <div
              className="w-[300px] h-[300px] border-[2px] rounded-lg shadow-lg p-4 cursor-pointer hover:scale-110 duration-300 mx-auto"
              key={id}
            >
              <img
                src={logo}
                className="w-[120px] h-[120px] mx-auto mb-3 p-1 rounded-full border-[2px]"
                alt={name}
              />
              <div className="text-center">
                <div className="font-bold text-xl mb-2">{name}</div>
                <p className="text-gray-700">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
              <div className="mt-4 flex gap-2 justify-center">
                <button className="bg-green-600 hover:bg-green-700 text-white font-bold px-4 py-2 rounded">
                  Live Link
                </button>
              
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortFolio;
