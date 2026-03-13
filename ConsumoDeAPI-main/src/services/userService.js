const API_URL = "https://fakestoreapi.com/users";

export const getAllUsers = async () => {
    const response = await fetch(API_URL);
    const data = await response.json();
    return data;
};

export const getUserById = async (id) => {
  const response = await fetch(`https://fakestoreapi.com/users/${id}`)
  const data = await response.json()
  return data
}

export const deleteUser = async (id) => {
  const response = await fetch(`https://fakestoreapi.com/users/${id}`, {
    method: "DELETE"
  })

  const data = await response.json()
  return data
}

export const createUser = async (userData) => {

  const response = await fetch("https://fakestoreapi.com/users", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(userData)
  })

  const data = await response.json()
  return data
}