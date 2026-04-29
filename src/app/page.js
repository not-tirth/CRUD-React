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
  //Use state
  const [users, setUsers] = useState([]);
  const [editIndex, setEditIndex] = useState(null);
  const [errors, setErrors] = useState({});
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 3;

  // For Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  // Submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) return;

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
  // Edit
  const handleEdit = (index) => {
    setFormData(users[index]);
    setEditIndex(index);
  };
  // Delete
  const handleDelete = (index) => {
    const updateUsers = users.filter((_, a) => a !== index);
    setUsers(updateUsers);
  };

  // Search
  const filterUser = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase()),
  );
  // Sort
  const sortUser = [...filterUser].sort((a, b) => {
    if (sort == "asc") return a.name.localeCompare(b.name);
    if (sort == "desc") return b.name.localeCompare(a.name);
  });
  // Validation
  const validate = () => {
    let err = {};
    if (!formData.name) err.name = "Enter your name";
    if (!formData.email.includes("@")) err.email = "Invalid email";
    if (formData.password.length < 4) err.password = "Min 4 characters";
    if (formData.phone.length !== 10) err.phone = "10 digits";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = sortUser.slice(indexOfFirstUser, indexOfLastUser);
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
        <span>{errors.name}</span>

        <input
          type="email"
          name="email"
          placeholder="enter a email"
          value={formData.email}
          onChange={handleChange}
        />
        <span>{errors.email}</span>

        <input
          type="password"
          name="password"
          placeholder="enter your password"
          value={formData.password}
          onChange={handleChange}
        />
        <span>{errors.password}</span>

        <input
          type="tel"
          name="phone"
          placeholder="enter your number"
          value={formData.phone}
          onChange={handleChange}
        />
        <span>{errors.phone}</span>

        <div>
          {/* Gender */}
          <div>
            <label>Gender</label>

            <label>
              <input
                type="radio"
                name="gender"
                value="male"
                onChange={handleChange}
              />
              Male
            </label>

            <label>
              <input
                type="radio"
                name="gender"
                value="female"
                onChange={handleChange}
              />
              Female
            </label>
          </div>
          {/* Checkbox */}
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
            <input
              type="text"
              placeholder="Search by name"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="asc">A to Z</option>
              <option value="desc">Z to A</option>
            </select>
          </div>
        </div>

        <button type="submit">Submit</button>
      </form>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Password</th>
            <th>Phone</th>
            <th>Gender</th>
            <th>Skills</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {currentUsers.map((user, index) => (
            <tr key={index}>
              <td>{user.name}</td>
              <td>{user.email}</td>
              <td>{user.password}</td>
              <td>{user.phone}</td>
              <td>{user.gender}</td>
              <td>{user.skill}</td>

              <td>
                <button onClick={() => handleEdit(index)}>Edit</button>
                <button onClick={() => handleDelete(index)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div>
        {[...Array(Math.ceil(sortUser.length / usersPerPage))].map(
          (_, index) => (
            <button key={index} onClick={() => setCurrentPage(index + 1)}>
              {index + 1}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
