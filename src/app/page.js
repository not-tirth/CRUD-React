"use client";
import { useEffect, useState } from "react";

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    phone: "",
    gender: "",
    skill: [],
  });

  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setUsers([...users, formData]);

    setFormData({
      name: "",
      email: "",
      password: "",
      phone: "",
      gender: "",
      skill: [],
    });
  };

  const handleEdit = (index) => {
    setFormData(users[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    const updateUsers = users.filter((_, a) => a !== index);
    setUsers(updateUsers);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="enter a name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="enter a email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="enter your password"
          value={formData.password}
          onChange={handleChange}
        />

        <input
          type="tel"
          name="phone"
          placeholder="enter your number"
          value={formData.phone}
          onChange={handleChange}
        />

        <div>
          <div>
            <label>Gender</label>

            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === "male"}
                onChange={handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === "female"}
                onChange={handleChange}
              />
              Female
            </label>
          </div>
          <div>
            <lable>Skills</lable>

            <label>
              <input
                type="checkbox"
                name="skill"
                value="HTML"
                onChange={handleChange}
              />
              HTML
            </label>

            <label>
              <input
                type="checkbox"
                name="skill"
                value="Css"
                onChange={handleChange}
              />
              Css
            </label>
            <label>
              <input
                type="checkbox"
                name="skill"
                value="Jss"
                onChange={handleChange}
              />
              Js
            </label>
          </div>
        </div>

        <button type="submit">Submit</button>
      </form>
      <ol>
        {users.map((user, index) => (
          <li key={index}>
            {user.name}|{user.email}|{user.password}|{user.phone}|{user.gender}
            {user.skill}
            <button onClick={() => handleEdit(index)}>Edit</button>
            <button onClick={() => handleDelete(index)}>Delete</button>
          </li>
        ))}
      </ol>
    </div>
  );
}
