import React, { useEffect, useState } from 'react'
import Button from '../../Button'
import groupService from '../../../features/groupAPI'


function AllGroups() {
  const [error, setError] = useState("")
  const [groupOtipns, setGroupOptions] = useState([])

  useEffect(() => {
    const fetchGroups = async () => {
      try {
        const response = await groupService.getAllGroups();
        //console.log(response)
        const formatted = response.map(group => {
          return {
            label: group.name,
            value: group.description,
          }
        })
        //console.log(formatted)
        setGroupOptions(formatted);
      } catch (error) {
        setError(error.message)
        console.error("Error fetching groups:", error);
      }
    };

    fetchGroups();
  }, []);

  return (
    <div>
        <h3 className="text-xl font-semibold mb-4">All Groups</h3>
        <table className="w-full border mb-4">
          <thead>
            <tr>
              <th className="border p-2">Group Name</th>
              <th className="border p-2">Description</th>
            </tr>
          </thead>
          <tbody>
            {groupOtipns.map((group) => (
              <tr key={`${group.label}-${group.value}`} >
                <td key={group.label + 'label'} className="border p-2 bg-gray-50 text-gray-700 font-medium">
                  {group.label}
                </td>
                <td key={group.value + 'value'} className="border p-2 bg-white text-gray-900 font-normal">
                  {group.value}
                </td>
              </tr>
            ))}
          </tbody>

        </table>
    </div>
  )
}

export default AllGroups
