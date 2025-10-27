import React from 'react';
import ChatComponent from "./chatComp";

const Home = () => {
  return (
    <section className="w-full min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center px-4 sm:px-8 py-12">
      <div className="w-full max-w-6xl text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-blue-600 mb-4">
          Welcome to MyApp!
        </h1>
        <p className="text-base sm:text-lg text-gray-800 dark:text-gray-300 leading-relaxed">
          This is the home page. Here you can learn more about our platform, register an account,
          or log in if you're already a member.
        </p>
      </div>
      <ChatComponent />
    </section>
  );
};

export default Home;
