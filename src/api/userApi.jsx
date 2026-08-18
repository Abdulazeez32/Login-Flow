import axios from "axios";


const BASE_URL = "https://6985ac756964f10bf2540df1.mockapi.io/users";

export const fetchUsers = async () => {
  try {
    const response = await axios.get(BASE_URL);
    return response.data;
  } catch (error) {
    throw new Error("Failed to fetch users");
  }
};

export const createUser = async (newUser) => {
  try {
    const response = await axios.post(BASE_URL, newUser);
    return response.data;
  } catch (error) {
    throw new Error("Failed to create user");
  }
};

export const updateUser = async (user) => {
  try {
    const response = await axios.put(`${BASE_URL}/${user.id}`, user);
    return response.data;
  } catch (error) {
    throw new Error("Failed to update user");
  }
};

export const deleteUser = async (id) => {
  const response = await fetch(`http://localhost:3000/users/${id}`, {
    method: "DELETE",
  });
  return response.json();
};
