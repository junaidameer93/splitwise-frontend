import React, { useState } from 'react'
import AddExpense from './ExpenseComponents/AddExpense.jsx'
import ExpenseSummary from './ExpenseComponents/ExpenseSummary.jsx'

const sectionExpenseComponents = {
  'Summary': ExpenseSummary,
  'Add Expense': AddExpense,
}

const ExpensesTab = () => {
  const [activeExpenseSection, setActiveExpenseSection] = useState('Summary')
  const ActiveComponent = sectionExpenseComponents[activeExpenseSection]

  return (
    <div className='w-full max-w-3xl mb-40'>
      <div className='space-x-4 mb-6'>
        {Object.keys(sectionExpenseComponents).map((option) => (
          <button
            key={option}
            onClick={() => setActiveExpenseSection(option)}
            className={`px-4 py-2 rounded ${activeExpenseSection === option ? 'bg-blue-400 text-blue-100' : 'bg-gray-100 border border-blue-500 text-blue-500'}`}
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

export default ExpensesTab
