import React, { useState } from 'react'
import api from '../api/axios'

function AddUsers({ refreshUsers }) {

  const [name, setName] = useState("")
  const [designation, setDesignation] = useState("")
  const [about, setAbout] = useState("")
  const [yearOfExperience, setYearOfExperience] = useState("")
  const [location, setLocation] = useState("")

  const handleSumbit = async (e) => {
    e.preventDefault()

    if (!name || !designation || !about || !yearOfExperience || !location) {
      alert("Please fill all fields")
      return
    }

    try {
      await api.post("/users", {
        name,
        designation,
        about,
        yearOfExperience,
        location,
      })

      setName("")
      setDesignation("")
      setAbout("")
      setYearOfExperience("")
      setLocation("")

      if (refreshUsers) refreshUsers()

    } catch (err) {
      console.log(err.message)
    }
  }

  return (
    <div>
      <form onSubmit={handleSumbit}>

        <label>Name :</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>Designation :</label>
        <input
          type="text"
          value={designation}
          onChange={(e) => setDesignation(e.target.value)}
        />

        <label>About :</label>
        <input
          type="text"
          value={about}
          onChange={(e) => setAbout(e.target.value)}
        />

        <label>Year Of Experience :</label>
        <input
          type="text"
          value={yearOfExperience}
          onChange={(e) => setYearOfExperience(e.target.value)}
        />

        <label>Location :</label>
        <input
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <button type="submit">Submit</button>

      </form>
    </div>
  )
}

export default AddUsers
