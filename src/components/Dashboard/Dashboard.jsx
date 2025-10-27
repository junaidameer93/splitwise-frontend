import React, { useState } from 'react'
import GroupsTab from './GroupsTab.jsx'
import ExpensesTab from './ExpensesTab.jsx'
import ProfileTab from './ProfileTab.jsx'

const tabComponents = {
  Expenses: ExpensesTab,
  Groups: GroupsTab,
  Profile: ProfileTab,
}

const DashboardComponent = () => {
  const [activeTab, setActiveTab] = useState('Expenses')
  const ActiveTabComponent = tabComponents[activeTab]

  return (
    <div className='w-full min-h-screen flex flex-col items-center justify-start bg-gray-900 max-h-64 overflow-y-auto  p-2 rounded'>
      <h1 className='text-3xl font-bold text-blue-600 mb-6'>Welcome to your dashboard!</h1>

      <div className='flex space-x-6 mb-6 '>
        {Object.keys(tabComponents).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 rounded ${activeTab === tab ? 'bg-blue-400 text-white' : 'bg-white border border-blue-600 text-blue-600'}`}
          >
            {tab}
          </button>
        ))}
      </div>

      <ActiveTabComponent  />
    </div>
  )
}

export default DashboardComponent
