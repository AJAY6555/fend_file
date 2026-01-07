import React, { useEffect, useState } from 'react'
import api from '../api/axios'
import AddUsers from './AddUsers'

function Users() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)
  const [showAddUser, setShowAddUser] = useState(false)

  const getData = async () => {
    try {
      const res = await api.get("/users")
      setUsers(res.data)
    } catch (err) {
      console.log(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  if (loading) return <div>Loading...</div>

  return (
    <>
      {/* Button */}
      <button onClick={() => setShowAddUser(!showAddUser)}>
        {showAddUser ? "Back to Users" : "Add User"}
      </button>

      {/* Conditional Render */}
      {showAddUser ? (
        <AddUsers
          refreshUsers={getData}
          closeForm={() => setShowAddUser(false)}
        />
      ) : (
        <div>
          {users.map((item) => (
            <div key={item._id}>
              <div>{item.name}</div>
              <div>{item.designation}</div>
              <div>{item.about}</div>
              <div>{item.yearOfExperience}</div>
              <div>{item.location}</div>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default Users
