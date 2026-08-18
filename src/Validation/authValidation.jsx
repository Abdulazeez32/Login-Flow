export const loginValidation = {
  username: { required: "Username required", minLength: { value: 3, message: "Minimum 3 characters" } },
  password: { required: "Password required", minLength: { value: 6, message: "Minimum 6 characters" } },
  confirmpassword: { required: "Password required", minLength: { value: 6, message: "Minimum 6 characters" } },
};

export const registerValidation = {
  username: { required: "Username required", minLength: { value: 3, message: "Minimum 3 characters" } },
  password: { required: "Password required", minLength: { value: 6, message: "Minimum 6 characters" } },
   confirmpassword: { required: "Password required", minLength: { value: 6, message: "Minimum 6 characters" } },
  email: { required: "Email required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" } },
  phone: { required: "Phone required", pattern: { value: /^[0-9]{10}$/, message: "Phone must be 10 digits only" } },
  address: { required: "Address required" },
  role: { required: "Role required" },
};
export const addValidation = {
  username: { required: "Username required", minLength: { value: 3, message: "Minimum 3 characters" } },
  password: { required: "Password required", minLength: { value: 6, message: "Minimum 6 characters" } },
  email: { required: "Email required", pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" } },
  phone: { required: "Phone required", pattern: { value: /^[0-9]{10}$/, message: "Phone must be 10 digits only" } },
  address: { required: "Address required" },
  
};