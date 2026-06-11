import React from 'react';

export default function AndromedaLanding() {
  return (
    <div className='min-h-screen flex flex-col items-center justify-center text-center bg-white text-neutral-900'>
      <h1 className='text-4xl font-bold text-blue-600 mb-4'>🚀 Andromeda Landing</h1>
      <p className='max-w-xl text-neutral-600 mb-6'>
        Estructura base lista para desplegar tu landing en Vercel o GitHub Pages.
      </p>
      <a href='https://vercel.com' target='_blank' rel='noreferrer'>
        <button className='px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition'>
          Publicar en Vercel
        </button>
      </a>
    </div>
  );
}