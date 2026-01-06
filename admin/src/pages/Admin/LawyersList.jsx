import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'

const LawyersList = () => {

  const { lawyers, aToken, getAllLawyers, changeAvailability } = useContext(AdminContext)

  useEffect(() => {
    if (aToken) {
      getAllLawyers()
    }
  }, [aToken, getAllLawyers])

  return (
    <div className="m-5 max-h-[90vh] overflow-y-scroll ">
      <h1 className="text-lg font-medium">All Lawyers</h1>
      <div className="w-full flex flex-wrap gap-4 pt-5 gap-y-6">
        {lawyers && lawyers.length > 0 ? (
          lawyers.map((item, index) => (
            <div
              className="border border-indigo-200 rounded-xl max-w-56 overflow-hidden cursor-pointer group"
              key={index}
            >
              {/* <img className='bg-indigo-50 group-hover:bg-[#4682B4] transition-all duration-500' src={item.image} alt="" /> */}
              <img
                className="bg-indigo-50 group-hover:bg-[#4682B4] transition-all duration-500"
                src={item.image?.url}
                alt={item.name}
              />
              <div className="p-4">
                <p className="text-neutral-800 text-lg font-medium">
                  {item.name}
                </p>
                <p className="text-zinc-600 text-sm">{item.practice}</p>
                <div className="mt-2 flex items-center gap-1 text-sm">
                  <input
                    onChange={() => changeAvailability(item._id)}
                    type="checkbox"
                    checked={item.available}
                  />
                  <p>Available</p>
                </div>
              </div>
            </div>
          ))
        ) : (
          <p>No lawyers available</p>
        )}
      </div>
    </div>
  );
}

export default LawyersList
