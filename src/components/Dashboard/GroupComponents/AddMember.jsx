import React, {useState, useEffect} from 'react'
import Button from '../../Button.jsx'
import Select from '../../Select.jsx'
import groupService from "../../../features/groupAPI.js"
import authService from "../../../features/authAPI.js"
import { useForm } from "react-hook-form"
import { useNavigate } from 'react-router-dom';

const AddMember = () => {
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const {register, handleSubmit,reset, formState: { errors }} = useForm()
  const [groupOtipns, setGroupOptions] = useState([])
  const [memberOptions, setMemberOptions] = useState([])
  const navigate = useNavigate()

  useEffect(() => {

    const fetchGroups = async () => {
      try {
        const response = await groupService.getAllGroups();
        //console.log(response)
        const formatted = response.map(group => {
          return {
            label: group.name,
            value: group._id,
          }
        })   
        setGroupOptions(formatted);
          
      } catch (error) {
        console.error("Error fetching groups:", error);
      }
    };
    const fetchMembers = async () => {
      try {
        const response = await authService.getAllUsers();
        //console.log(response)
        const formatted = response.map(group => {
          return {
            label: group.fullname,
            value: group._id,
          }
        })   
        setMemberOptions(formatted);
          
      } catch (error) {
        console.error("Error fetching groups:", error);
      }
    };

    fetchMembers();
    fetchGroups();
  }, [Select]);

  const handleAddMember = async (data) => {
    setError("")
    setSuccess("")
    setLoading(true)
    try {
      const {group, member} = data;
      const response = await groupService.addMemberToGroup(group, member)
      const message = response?.data?.message || 'Something went wrong';
      
      if (response) {
        setSuccess(message);
        reset();  
        navigate("/dashboard");

      }
    } catch (error) {
      setError(error.message)
      setSuccess("")

    } finally {
      setLoading(false)
      reset(); 
    }
  }
  
  return (
    <div>
      <h3 className="text-xl font-semibold mb-4">Add Member to Group</h3>
      <form onSubmit={handleSubmit(handleAddMember)} className='mt-6'>
        <table className="w-full border mb-4">
         
          <tbody>
            <tr>
              <td className="border p-2">
              <Select
                options={groupOtipns}
                label="Select Group"
                className="mb-4"
                defaultValue=""
                {...register("group", { required: "Please select a group" })}
              />
              </td>
              <td className="border p-2">
              <Select
                options={memberOptions}
                label="Select Member"
                className="mb-4"
                defaultValue=""
                {...register("member", { required: "Please select a member" })}
              />
              </td>
            </tr>
          </tbody>
        </table>

        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? "Loading..." : "Add Member"}
        </Button>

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
    

  )
}

export default AddMember
