import React from "react";

export default function UserCard({ profil }) {
  return (
    <div className='bg-white shadow-xl shadow-black rounded-lg p-6 m-4 w-65 max-w-sm mx-auto'>
      <div className='flex flex-col items-center '>
        <img src={profil.avatarUrl} alt='Photo de profile' className='rounded-full h-32 w-32 object-cover mb-4' />
        <h2 className='text-xl font-bold text-gray-800 text-center'>{profil.name}</h2>
        <p className='text-gray-600 text-sm text-center'>{profil.email}</p>
      </div>
      <div className='bg-gray-300 rounded-lg'>
        <p className='p-3 text-center text-sm mt-2'>{profil.class}</p>
      </div>
    </div>
  );
}
