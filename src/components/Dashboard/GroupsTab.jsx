import React, { useState } from 'react'
import AddMember from './GroupComponents/AddMember'
import CreateGroup from './GroupComponents/CreateGroup'
import AllGroups from './GroupComponents/AllGroups'
import MyGroups from './GroupComponents/MyGroups'

const sectionGroupComponents = {
  'Add member': AddMember,
  'Create group': CreateGroup,
  'My Groups': MyGroups,
  'All groups': AllGroups,
}

const GroupsTab = () => {
  const [activeGroupSection, setActiveGroupSection] = useState('Add member')
  const ActiveComponent = sectionGroupComponents[activeGroupSection]

  return (
    <div className='w-full max-w-3xl'>
      <div className='space-x-4 mb-6'>
        {Object.keys(sectionGroupComponents).map((option) => (
          <button
            key={option}
            onClick={() => setActiveGroupSection(option)}
            className={`px-4 py-2 rounded ${activeGroupSection === option ? 'bg-blue-400 text-blue-100' : 'bg-gray-100 border border-blue-500 text-blue-500'}`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className='bg-blue-100 rounded-xl p-6 shadow text-gray-800 mb-6'>
        <ActiveComponent />
      </div>
    </div>
  )
}

export default GroupsTab
