import React from 'react'
import { useLoaderData } from 'react-router-dom'

function Api() {
    const data = useLoaderData()
    // const [data, setData] = useState({})
    // useEffect(() => {
    //     fetch('https://api.github.com/users/hiteshchoudhary')
    //     .then(response => response.json())
    //     .then(data => (setData(data), console.log(data)))
    // },[])

  return (
    <div>
        <section className="w-full min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center px-4 sm:px-8 py-12">
            
            <div className="w-full max-w-sm text-center">
                <img src={data.avatar_url} alt="Avatar" className="rounded-full w-full h-auto mb-4" />
                

            </div>
            <div className="w-full max-w-6xl text-center">
                <h2 className="te   xt-2xl sm:text-3xl lg:text-4xl font-bold text-blue-600 mb-6 text-center">
                    Api Call for GitHub User Hitesh
                </h2>

                <p className="text-base sm:text-lg text-gray-700 mb-4 leading-relaxed">
                     <span className="font-semibold text-white"> Github Followers: {data.followers}</span>
                </p>

               
            </div>
        </section>
    </div>
  )
}

export default Api

export const loadUser = async () => {   
    const response = await fetch('https://api.github.com/users/hiteshchoudhary')
    const data = await response.json()
    return data
}
