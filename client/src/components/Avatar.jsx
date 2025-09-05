import React from 'react';

function Avatar({ name, imageUrl, size = 40 }) {
  const firstLetter = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <>
      {imageUrl ? (
        <img
          src={imageUrl}
          alt={name}
          className="rounded-full object-cover"
          style={{ width: size, height: size }}
        />
      ) : (
        <div
          className="rounded-full bg-blue-600 text-white flex justify-center items-center font-bold select-none"
          style={{ width: size, height: size, fontSize: size / 2 }}
        >
          {firstLetter}
        </div>
      )}
    </>
  );
}

export default Avatar;
