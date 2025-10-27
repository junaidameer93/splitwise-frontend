import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import Button from '../../Button.jsx';
import Input from '../../Input.jsx';
import Select from '../../Select.jsx';
import groupService from "../../../features/groupAPI.js";
import authService from "../../../features/authAPI.js";
import expenseService from "../../../features/expenseAPI.js";
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

const AddExpense = () => {
  const { register, handleSubmit, reset, setValue, watch, formState: { errors }} = useForm();
  const [groupOptions, setGroupOptions] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const selectedGroupId = watch("group");
  const userData = useSelector((state) => state.auth.userData);

  useEffect(() => {
    const fetchGroupsAndUsers = async () => {
      try {
        const groups = await groupService.getUserGroups(userData._id);
        //const groups = await groupService.getAllGroups();
        const users = await authService.getAllUsers();

        const formattedGroups = groups.data.map(group => ({
          label: group.name,
          value: group._id,
          members: group.members,
        }));

        const formattedUsers = users.map(user => ({
          label: user.fullname,
          value: user._id,
        }));

        setGroupOptions(formattedGroups);
        setAllUsers(formattedUsers);
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchGroupsAndUsers();
  }, []);

  useEffect(() => {
    if (selectedGroupId) {
        setSelectedUsers([]);
        setValue("paidBy", filteredMembers);
        const selectedGroup = groupOptions.find(g => g.value === selectedGroupId);
        const groupMemberIds = selectedGroup?.members || [];

        const members = allUsers.filter(user => groupMemberIds.includes(user.value));
        setFilteredMembers(members);
    } else {
        setFilteredMembers([]);
    }
  }, [selectedGroupId, groupOptions, allUsers]);

  const handleUserSelect = (userId) => {
    setSelectedUsers(prevSelected => {
      if (prevSelected.includes(userId)) {
        return prevSelected.filter(id => id !== userId);
      }
      return [...prevSelected, userId]; 
    });
  };

  const onSubmit = async (data) => {
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const payload = {
        group: data.group,
        amount: parseFloat(data.amount),
        description: data.description,
        paidBy: data.paidBy,
        splitAmong: selectedUsers,
      };

      if (selectedUsers.length === 0) {
        setError("Please select at least one user to split the expense.");
        return;
      }
      if (data.amount <= 0) {
        setError("Expense amount must be greater than zero.");
        return;
      }


      const response = await expenseService.addExpense(payload);
      const message = response?.data?.message || 'Expense added successfully';

      setSuccess(message);
      reset();
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Add Expense</h3>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-6">
        <table className="w-full border mb-4">
            <tbody>
            <tr>
                <td className="border p-2 " colSpan={2}>
                <Select
                    label="Select Group"
                    options={groupOptions}
                    defaultValue=""
                    {...register("group", { required: true })}
                />
                </td>
            </tr>

            {selectedGroupId && (
                <>
                <tr>
                    <td className="border p-2 rounded-lg">
                    <Input
                        type="number"
                        placeholder="Expense amount"
                        label=""
                        className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
                        {...register("amount", { required: "Amount is required" })}
                    />
                    </td>
                    <td className="border p-2 rounded-lg">
                    <Input
                        type="text"
                        placeholder="Expense description"
                        label=""
                        className="px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 border border-gray-200 w-full"
                        {...register("description", { required: "Description is required" })}
                    />
                    </td>
                </tr>

                <tr>
                    <td className="border p-2">
                    <label className="block text-sm mb-1">Paid By</label>
                    <Select
                        label="Paid By"
                        options={filteredMembers}
                        defaultValue=""
                        {...register("paidBy", { required: "Paid By is required" })}
                    />
                    </td>
                    <td className="border p-2 align-top">
                    <label className="block text-sm mb-1">Split Among</label>
                    <div className="max-h-48 overflow-y-auto">
                        <ul className="space-y-2">
                        {filteredMembers.map(user => (
                            <li
                            key={user.value}
                            className={`flex items-center justify-between p-2 border-2 rounded-lg cursor-pointer ${selectedUsers.includes(user.value) ? 'bg-blue-500 text-white' : 'bg-white text-gray-700'}`}
                            onClick={() => handleUserSelect(user.value)}
                            >
                            <span className="font-bold">{user.label}</span>
                            <input
                                type="checkbox"
                                className="hidden"
                                checked={selectedUsers.includes(user.value)}
                                readOnly
                            />
                            <span className={`w-6 h-6 border rounded-full flex items-center justify-center ${selectedUsers.includes(user.value) ? 'bg-white' : 'bg-gray-300'}`}>
                                {selectedUsers.includes(user.value) && <span className="text-blue-500">✔</span>}
                            </span>
                            </li>
                        ))}
                        </ul>
                    </div>
                    </td>
                </tr>
                </>
            )}
            </tbody>
        </table>

        {selectedGroupId && (
            <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Saving..." : "Add Expense"}
            </Button>
        )}

        {error && <p className="text-red-600 text-center mt-4">{error}</p>}
        {success && <p className="text-green-600 text-center mt-4">{success}</p>}

        {Object.values(errors).length > 0 && (
            <div className="text-red-500 text-sm mt-2 space-y-1">
                {Object.values(errors).map((err, idx) => (
                <p key={idx}>{err.message}</p>
                ))}
            </div>
        )}
        </form>

    </div>
  );
};

export default AddExpense;
