
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center py-8">
      <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-indigo-500 text-transparent bg-clip-text">
        映画レビューライター
      </h1>
      <p className="text-slate-400 mt-2">
        作品名とトーンを選ぶだけで、映画レビューを瞬時にお届け
      </p>
    </header>
  );
};

export default Header;