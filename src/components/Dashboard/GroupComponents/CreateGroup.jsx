import React, {useState} from 'react'
import Button from '../../Button.jsx'
import Input from '../../Input.jsx'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import groupService from '../../../features/groupAPI.js'

function CreateGroup() {
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")
  const [loading, setLoading] = useState(false)
  const {register, handleSubmit, reset, formState: { errors } } = useForm()
  const navigate = useNavigate()

  const handleCreateGroup = async (data) => {
    //console.log(data)
    setError("")
    setSuccess("")
    setLoading(true)
    try {
      const {name, description} = data;
      const response = await groupService.createGroup(name, description)
      //console.log(response)
      const message = response?.message || 'Something went wrong';

      if (response) {
        setSuccess(message)
        navigate("/dashboard")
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
        <h3 className="text-xl font-semibold mb-4">Create New Group</h3>
        <form onSubmit={handleSubmit(handleCreateGroup)} className="mt-6">
          <table className="w-full border mb-4">
            <thead>
              <tr>
                <th className="border p-2"></th>
                <th className="border p-2"></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border p-2">
                  <Input
                    type="text"
                    placeholder="Enter group name"
                    label=""
                    {...register("name", { required: "Group name is required" } )}
                  />
                </td>
                <td className="border p-2">
                  <Input
                      type="text"
                      placeholder="Enter group description"
                      label=""
                      {...register("description", { required: "Description is required" })}
                      error={errors.description?.message}
                    />
                </td>
              </tr>
            </tbody>
          </table>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Loading..." : "Create Group"}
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

export default CreateGroup
