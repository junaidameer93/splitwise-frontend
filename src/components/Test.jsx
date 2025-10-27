import React from 'react';
import { useParams } from 'react-router-dom';



const Test = () => {
    const { userId } = useParams();
  return (
    <section className="w-full min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center px-4 sm:px-8 py-12">

      <div className="w-full max-w-6xl text-center">
        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-6 text-center">
          Test Page {userId}
        </h2>

        <p className="text-base sm:text-lg text-gray-700 mb-4 leading-relaxed">
          Welcome to <span className="font-semibold text-blue-500">MyApp</span> — a modern web application built to provide a simple, smooth, and secure user experience. Whether you're new or returning, we aim to keep things intuitive and efficient.
        </p>

        <p className="text-base sm:text-lg text-gray-700 mb-4 leading-relaxed">
          This project is designed using the MERN stack (MongoDB, Express.js, React, Node.js), and it's a great foundation for learning full-stack development. We're committed to constantly improving and adding more features.
        </p>

        <p className="text-base sm:text-lg text-gray-700 leading-relaxed">
          Thanks for visiting! Feel free to register or log in to explore more.
        </p>
      </div>
    </section>
  );
};

export default Test;
