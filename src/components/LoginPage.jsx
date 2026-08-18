import { useState } from "react";
import {
  TextField,
  Button,
  Tabs,
  Tab,
  Box,
  Stack,
  Paper
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import { loginSuccess, logout } from "../features/authSlice";
import { fetchUsers, createUser, updateUser, deleteUser } from "../api/userApi";
import {
  loginValidation
  ,registerValidation,
  addValidation
} from "../Validation/authValidation";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function LoginPage() {

  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const { user } = useSelector((state) => state.auth);

  const [tabIndex, setTabIndex] = useState(0);
  const [showRegister, setShowRegister] = useState(false);

  const { handleSubmit: loginSubmit, control: loginControl, reset: resetLogin } = useForm();
  const { handleSubmit: registerSubmit, control: registerControl, reset: resetRegister } = useForm();
  const { handleSubmit: editSubmit, control: editControl, reset: resetEdit } = useForm();

  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers
  });

  const createMutation = useMutation({
    mutationFn: createUser,
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      toast.success("User Added");
      resetRegister();
      resetUser();
    }
  });

  const deleteMutation = useMutation({
  mutationFn: deleteUser,
  onSuccess: () => {
    queryClient.invalidateQueries(["users"]);
    toast.success("User Deleted");
  }
});

  const updateMutation = useMutation({
    mutationFn: updateUser,
    onSuccess: (updatedUser) => {
      queryClient.invalidateQueries(["users"]);

      if (user?.id === updatedUser.id) {
        dispatch(loginSuccess(updatedUser));
      }

      toast.success("Profile Updated");
    }


  });

  const { handleSubmit: createUserSubmit, control: createUserControl, reset: resetUser } =
    useForm();

  const onLogin = (data) => {
    const foundUser = users.find(
      (u) => u.username === data.username && u.password === data.password
    );

    if (!foundUser) {
      toast.error("Invalid Credentials");
      return;
    }

    dispatch(loginSuccess(foundUser));
    resetLogin();
    resetEdit(foundUser);

    toast.success("Login Successful");


  };

  const onRegister = (data) => {
    const newAdmin = { ...data, role: "admin" };
    createMutation.mutate(newAdmin);
    setShowRegister(false);
  };

  const onCreateUser = (data) => {
    const newUser = { ...data, role: "user", createdBy: user.id };
    createMutation.mutate(newUser);
  };

  const onUpdate = (data) => {
    updateMutation.mutate({
      id: user.id,
      ...data
    });
  };

  const handleLogout = () => {
    dispatch(logout());
    setTabIndex(0);
    toast.info("Logged Out");
  };

  const myUsers = users.filter((u) => u.createdBy === user?.id);

  return (

    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#1e3c72,#2a5298)"
      }}
    >

      <ToastContainer autoClose={1500} />

      <Paper
        elevation={6}
        sx={{
          width: 450,
          p: 4,
          borderRadius: 3
        }}
      >

        <h2 style={{ textAlign: "center" }}>User Management</h2>

        {user && (
          <Tabs
            value={tabIndex}
            onChange={(e, val) => setTabIndex(val)}
            centered
            sx={{ mb: 2 }}
          >
            <Tab label=" Profile" />
            <Tab label="Edit Profile" />
            {user.role === "admin" && <Tab label="Add User" />}
            {user?.role === "admin" && <Tab label="My Users" />}

          </Tabs>
        )}

        {/* LOGIN */}
        {!user && !showRegister && (
          <Box>

            <h3>Login</h3>

            <form>

              <Controller
                name="username"
                control={loginControl}
                rules={loginValidation.username}
                render={({ field, fieldState }) => (
                  <TextField
                    label="Username"
                    fullWidth
                    margin="normal"
                    {...field}
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />

              <Controller
                name="password"
                control={loginControl}
                rules={loginValidation.password}
                render={({ field, fieldState }) => ( 
                  <TextField
                    label="Password"
                    type="password"
                    fullWidth
                    margin="normal"
                    {...field}
                    error={!!fieldState.error}
                    helperText={fieldState.error?.message}
                  />
                )}
              />

              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={loginSubmit(onLogin)}
                >
                  Login
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => setShowRegister(true)}
                >
                  Register
                </Button>
              </Stack>

            </form>

          </Box>
        )}

        {/* REGISTER */}
        {!user && showRegister && (

          <Box>

            <h3>Register Admin</h3>

            <form>

              {["username", "password", "email", "phone", "address"].map(
                (field) => (

                  <Controller
                    key={field}
                    name={field}
                    control={registerControl}
                    rules={registerValidation[field]}
                    render={({ field: input }) => (
                      <TextField
                        label={field}
                        fullWidth
                        margin="normal"
                        type={field === "password" ? "password" : "text"}
                        {...input}
                      />
                    )}
                  />

                )
              )}

              <Stack direction="row" spacing={2} sx={{ mt: 2 }}>

                <Button
                  variant="contained"
                  fullWidth
                  onClick={registerSubmit(onRegister)}
                >
                  Register
                </Button>

                <Button
                  variant="outlined"
                  fullWidth
                  onClick={() => setShowRegister(false)}
                >
                  login
                </Button>

              </Stack>

            </form>

          </Box>
        )}

        {/* VIEW PROFILE */}
        {user && tabIndex === 0 && (

          <Box sx={{ lineHeight: 2 }}>

            <p><b>Role:</b> {user.role}</p>
            <p><b>Username:</b> {user.username}</p>
            <p><b>Email:</b> {user.email}</p>
            <p><b>Phone:</b> {user.phone}</p>
            <p><b>Address:</b> {user.address}</p>

            <Button
              variant="contained"
              color="error"
              sx={{ mt: 2 }}
              onClick={handleLogout}
            >
              Logout
            </Button>

          </Box>
        )}
        

        {/* EDIT PROFILE */}
        {user && tabIndex === 1 && (

          <form>

            {["username", "password", "email", "phone", "address"].map(
              (field) => (

                <Controller
                  key={field}
                  name={field}
                  control={editControl}
                  render={({ field: input }) => (
                    <TextField
                      label={field}
                      fullWidth
                      margin="normal"
                      {...input}
                    />
                  )}
                />

              )
            )}

            <Button
              variant="contained"
              sx={{ mt: 2 }}
              onClick={editSubmit(onUpdate)}
            >
              Update
            </Button>

          </form>

        )}
        {/* MY USERS */}
        {user?.role === "admin" && tabIndex === 2 && (

          <Box>

            <h3>My Users</h3>

            {myUsers.length === 0 && <p>No Users Created</p>}

            {myUsers.map((u) => (

              <Box
                key={u.id}
                sx={{
                  display: "flex",
                  gap: 1,
                  mb: 2
                }}
              >

                <TextField
                  value={u.username}
                  label="Username"
                  fullWidth
                  disabled
                />

                <TextField
                  value={u.role}
                  label="Role"
                  fullWidth
                  disabled
                />

              
              </Box>

            ))}

          </Box>

        )}
        {user?.role === "admin" && tabIndex === 3 && (

  <Box>

    <h3>My Users</h3>

    {myUsers.length === 0 && <p>No Users Created</p>}

    {myUsers.map((u) => (

      <Box
        key={u.id}
        sx={{
          display: "flex",
          gap: 2,
          mb: 2,
          alignItems: "center"
        }}
      >

        <TextField
          value={u.username}
          label="Username"
          fullWidth
          disabled
        />

        <TextField
          value={u.role}
          label="Role"
          fullWidth
          disabled
        />

        

      </Box>

    ))}

  </Box>

)}

        {/* ADD USER */}
        {user?.role === "admin" && tabIndex === 2 && (

          <Box>

            <h3>Add User</h3>

            <form>

              {["username", "password", "email", "phone", "address"].map(
                (field) => (

                  <Controller
                    key={field}
                    name={field}
                    control={createUserControl}
                    rules={addValidation[field]}
                    render={({ field: input }) => (
                      <TextField
                        label={field}
                        fullWidth
                        margin="normal"
                        {...input}
                      />
                    )}
                  />

                )
              )}

              <Button
                variant="contained"
                sx={{ mt: 2 }}
                onClick={createUserSubmit(onCreateUser)}
              >
                Add User
              </Button>

            </form>

          </Box>
        )}


      </Paper>

    </Box>


  );
}
