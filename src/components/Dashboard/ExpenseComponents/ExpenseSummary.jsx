import React, { useState, useEffect, use } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../../Button.jsx';
import Input from '../../Input.jsx';
import Select from '../../Select.jsx';
import groupService from "../../../features/groupAPI.js";
import expenseService from "../../../features/expenseAPI.js";
import { useSelector } from 'react-redux';

const ExpenseSummary = () => {
  const { register, watch, reset } = useForm();
  const [groupOptions, setGroupOptions] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [summary, setSummary] = useState([]);
  const [simplified, setSimplified] = useState([]);
  const [group, setGroup] = useState("");
  const [activeTab, setActiveTab] = useState("simplified");
  const [display, setDisplay] = useState(false);
  
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const selectedGroupId = watch("group");
  const userData = useSelector((state) => state.auth.userData);

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const groups = await groupService.getUserGroups(userData._id);

        const formattedGroups = groups.data.map(group => ({
          label: group.name.toUpperCase(),
          value: group._id,
          members: group.members,
        }));

        setGroupOptions(formattedGroups);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchGroups();
  }, []);

  const getGroupSummary = async (groupId) => {

    try {
        setError("");
        setSuccess("");
        setExpenses([]);
        setSummary([]);
        setSimplified([]);
        setGroup("");
        setDisplay(true);

        if (!groupId) {
            setError("Please select a group.");
            setDisplay(false);
            return;
        }

        const response = await expenseService.getGroupExpenseSummary(groupId);
        response.group.name = response.group.name.toUpperCase();
        response.group.display = response.expenses.length > 0 ? true : false;

        setGroup(response.group);
        if (response?.expenses?.length > 0) {
            setExpenses(response.expenses || []);
            setSummary(response.summary);
            setSimplified(response.simplifiedTransactions);
            setGroup(response.group);
        }
        console.log(response);
        
        const message = response?.expenses?.length > 0 ? '' : 'No expenses found for this group';
        
        response?.expenses?.length > 0 ? setSuccess(message) : setError(message);
        //reset();
    } catch (err) {
        setError(err.message || "Something went wrong");
    } finally {
        setDisplay(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">{group.name} Group Expenses</h3>
        <table className="w-full border mb-4">
            <tbody>
            <tr>
                <td className="border p-2 " colSpan={2}>
                <Select 
                    label="Select Group"
                    options={groupOptions}
                    defaultValue=""
                    {...register("group", { required: true })}
                    onChange={(e) => {
                        getGroupSummary(e.target.value);
                    }}
                />
                </td>
            </tr>
            <tr>
                <td className="border p-2" colSpan={2}>       
                    {group.display && !display && (
                        <div className="mt-4 mr-8">
                            <div className=" space-x-4 mb-8">
                                <button className="mt-4 px-4 py-2 bg-gray-500 text-white rounded"
                                    onClick={() => settleUp()}
                                >
                                    Settle Up
                                </button>
                                <button
                                    className={`px-4 py-2 rounded ${activeTab === 'simplified' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                    onClick={() => setActiveTab("simplified")}
                                >
                                    Balances
                                </button>
                                <button
                                    className={`px-4 py-2 rounded ${activeTab === 'summary' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                    onClick={() => setActiveTab("summary")}
                                >
                                    Summary
                                </button>
                                <button
                                    className={`px-4 py-2 rounded ${activeTab === 'expenses' ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}
                                    onClick={() => setActiveTab("expenses")}
                                >
                                    Expenses
                                </button>
                            </div>
                            {activeTab === "simplified" && (
                            <>
                                {simplified.length === 0 ? (
                                <p className="text-sm text-gray-600">No debts to simplify.</p>
                                ) : (
                                <>
                                    <div className="mb-2 text-sm font-semibold">
                                        {(() => {
                                            let netBalance = 0;
                                            simplified.forEach((txn) => {
                                            if (txn.to === userData.fullname) {
                                                netBalance += txn.amount;
                                            } else if (txn.from === userData.fullname) {
                                                netBalance -= txn.amount;
                                            }
                                            });
                                            netBalance = Math.round(netBalance * 100) / 100;

                                            if (netBalance > 0) return `You are owed Rs.${netBalance}`;
                                            if (netBalance < 0) Areturn `You owe Rs.${Math.abs(netBalance)}`;
                                            return "All settled up!";
                                        })()}
                                    </div>

                                    <ul className="ml-6">
                                    {simplified.map((entry, index) => (
                                        <li key={index}>
                                        <strong>{entry.from}</strong> owes <strong>{entry.to}</strong> Rs.{entry.amount}
                                        </li>
                                    ))}
                                    </ul>
                                </>
                                )}
                            </>
                            )}


                            {activeTab === "summary" && (
                            <>
                                <h5 className="font-semibold mt-4">Summary (per user):</h5>
                                <table className="w-full border mb-4">
                                <thead>
                                    <tr className="bg-gray-100">
                                    <th className="border p-2">Name</th>
                                    <th className="border p-2">Total Paid</th>
                                    <th className="border p-2">Total Owed</th>
                                    <th className="border p-2">Balance</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {summary.map((item, index) => (
                                    <tr key={index}>
                                        <td className="border p-2">{item.user.fullname}</td>
                                        <td className="border p-2">{item.totalPaid}</td>
                                        <td className="border p-2">{item.totalOwed}</td>
                                        <td className="border p-2">{item.balance}</td>
                                    </tr>
                                    ))}
                                </tbody>
                                </table>
                            </>
                            )}

                            {activeTab === "expenses" && (
                            <>
                                <h5 className="font-semibold mt-2">All Group Expenses</h5>
                                <ul className="grid grid-cols-1 divide-y">
                                {expenses.slice().reverse().map((expense) => {
                                    const date = new Date(expense.createdAt).toLocaleDateString('en-GB', {
                                    day: 'numeric',
                                    month: 'short',
                                    timeZone: 'UTC',
                                    });

                                    const paidByCurrentUser = expense.paidBy._id === userData._id;

                                    const youPaidText = paidByCurrentUser ? (
                                        <>
                                          <strong>You</strong> paid <strong>Rs.{expense.amount}</strong>
                                        </>
                                      ) : (
                                        <>
                                          <strong>{expense.paidBy.fullname}</strong> paid <strong>Rs.{expense.amount}</strong>
                                        </>
                                      );

                                    let youLent = "";
                                    let youBorrowed = "";

                                    if (paidByCurrentUser) {
                                    // You paid → calculate how much others owe you
                                    const lentAmount = expense.splitDetails
                                        .filter((split) => split.user._id !== userData._id)
                                        .reduce((total, split) => total + split.amountOwed, 0);
                                        youLent = `You lent Rs.${lentAmount}`;
                                    } else {
                                    // Someone else paid → calculate your share (borrowed)
                                    const userSplit = expense.splitDetails.find(
                                        (split) => split.user._id === userData._id
                                    );
                                    if (userSplit) {
                                        youBorrowed = `You borrowed Rs.${userSplit.amountOwed}`;
                                    }
                                    }

                                    return (
                                    <li key={expense._id} className="p-2 border-2 rounded-lg mb-1">
                                        <div className="grid grid-cols-3 gap-4">
                                            <span>{date}</span>
                                            <div>
                                                <div className="font-medium">{expense.description}</div>
                                                <div className="text-sm text-gray-500">{youPaidText}</div>
                                            </div>
                                            {youLent && (
                                                <div className="text-sm text-right text-green-600">
                                                    {youLent}
                                                </div>
                                            )}
                                            {youBorrowed && (
                                                <div className="text-sm text-right text-red-600">
                                                    {youBorrowed}
                                                </div>
                                            )}
                                        </div>
                                    </li>
                                    );
                                })}
                                </ul>
                            </>
                            )}

                        </div>
                    )}
                </td>
            </tr>
            
            </tbody>
            
        </table>
        {error && <p className="text-red-600 text-center mt-4">{error}</p>}
        {success && <p className="text-green-600 text-center mt-4">{success}</p>}


    </div>
  );
};

export default ExpenseSummary;
