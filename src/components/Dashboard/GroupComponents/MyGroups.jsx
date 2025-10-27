import React, { use, useEffect, useState } from 'react'
import Button from '../../Button'
import groupService from '../../../features/groupAPI'
import { useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'

const MyGroups = () => {
  const navigate = useNavigate()
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [groupOtipns, setGroupOptions] = useState([])
  const userData = useSelector((state) => state.auth.userData);

  useEffect(() => {
    const fetchGroups = async () => {
      setError("")
      setSuccess("")
      try {
        
        const response = await groupService.getUserGroups(userData._id);
        
        const groupsWithMemberCount = response.data.map(group => ({
          ...group,
          memberCount: group.members.length
        }));

        const formatted = groupsWithMemberCount.map(group => {
          return {
            id: group._id,
            label: group.name,
            value: group.description,
            count: group.memberCount
          }
        })
        setGroupOptions(formatted);
      } catch (error) {
        setError(error.message)
      }
    };

    fetchGroups();
  },[])

  const handleLeave = async (e) => {
    const groupId = e.target.value;
    console.log(groupId)
    try {
      const response = await groupService.leaveGroup(groupId);
      console.log(response)
      const message = response?.message || 'Something went wrong';    
      if (response) {
        setGroupOptions((prevGroups) => prevGroups.filter(group => group.id !== groupId));
        setError("")
        navigate("/dashboard")
        setSuccess(message)
      }
    }
    catch (error) {
      setError(error.message)
      setSuccess("")
    }
  }


return (
  <div>
    <h3 className="text-xl font-semibold mb-4">My Groups</h3>
    <table className="w-full border mb-4">
      <thead>
        <tr>
          <th className="border p-2">Group Name</th>
          <th className="border p-2">Members Count</th>
        </tr>
      </thead>
      <tbody>
      {groupOtipns.map((group) => (
        <tr key={`${group.label}-${group.value}`}>
          <td className="border p-2 bg-gray-50 text-gray-700 font-medium">
              {group.label}
          </td>
          
          <td className="border p-2 bg-gray-50 text-gray-700 font-medium">
              {group.count}
          </td>
          <td className="border p-2 bg-white text-gray-900 font-normal">
            <Button className="w-sm" onClick={handleLeave} value={group.id}>Leave Group</Button>
          </td>
        </tr>
        ))}
      </tbody>
    </table>
    {error && <p className="text-red-600 text-center mt-4">{error}</p>}
    {success && <p className="text-green-600 text-center mt-4">{success}</p>}
  </div>
)}

export default MyGroups
