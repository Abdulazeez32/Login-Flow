import { useState } from "react";
import { TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem } from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useForm, Controller } from "react-hook-form";
import { loginSuccess, logout } from "../features/authSlice";
import { fetchUsers, createUser, updateUser } from "../api/userApi";
import { loginValidation, registerValidation } from "../Validation/authValidation";
import "../index.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
export default function Addusers() {

    const dispatch = useDispatch();
    const queryClient = useQueryClient();
    const { user } = useSelector((state) => state.auth);

    const [registerOpen, setRegisterOpen] = useState(false);

    const {
        handleSubmit: loginSubmit,
        control: loginControl,
        reset: resetLogin
    } = useForm();

    const {
        handleSubmit: registerSubmit,
        control: registerControl,
        reset: resetRegister
    } = useForm({
        defaultValues: { role: "user" }
    });
    const createMutation = useMutation({
        mutationFn: createUser,
        onSuccess: () => {
            queryClient.invalidateQueries(["users"]);
            toast.success("User added successfully");
            setRegisterOpen(false);
            resetRegister();
        }
    });
    const onLogin = (data) => {
        const foundUser = users.find(
            (u) => u.username === data.username && u.password === data.password
        );

        if (!foundUser) {
            toast.error("Invalid username or password");
            return;
        }
        if (data.confirmpassword && data.password !== data.confirmpassword) {
            toast.error("Confirm password did not match");
            return;
        }

        dispatch(loginSuccess(foundUser));
        resetLogin();

        toast.success(`Welcome ${foundUser.username}`);
    };
    const onRegister = (data) => {

        if (user?.role !== "admin") {
            toast.error("Only admin can add users");
            return;
        }
        createMutation.mutate(data);
    };
    const resetForm = () => {

        resetRegister({
            username: "",
            password: "",
            email: "",
            phone: "",
            address: "",
            role: "user"
        });
    };
    const exitRegister = () => {

        setRegisterOpen(false);

        resetForm();
    };
    const handleLogout = () => {
        dispatch(logout());
        toast.info("Logged out");
    };
    return(
    <>
        {user.role=== "admin" && (
            <Button
                variant="contained"
                onClick={() => setRegisterOpen(true)}
            >
                Add User
            </Button>
        )}
        <Button
            variant="outlined"
            color="error"
            onClick={handleLogout}
        >
            Logout
        </Button>
        <Dialog open={registerOpen} onClose={exitRegister} fullWidth>
            <DialogTitle>Add User</DialogTitle>
            <DialogContent>
                <Controller
                    name="role"
                    control={registerControl}
                    render={({ field }) => (
                        <TextField select fullWidth margin="normal" {...field}>
                            <MenuItem value="user">User</MenuItem>
                            <MenuItem value="admin">Admin</MenuItem>
                        </TextField>
                    )}
                />

                {["username", "password", "email", "phone", "address"].map((field) => (

                    <Controller
                        key={field}
                        name={field}
                        control={registerControl}
                        rules={registerValidation[field]}
                        render={({ field: input, fieldState }) => (

                            <TextField
                                label={field}
                                margin="normal"
                                fullWidth
                                type={field === "password" ? "password" : "text"}
                                {...input}
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                            />
                        )}
                    />

                ))}

            </DialogContent>

            <DialogActions>

                <Button onClick={registerSubmit(onRegister)}>
                    Submit
                </Button>

                <Button onClick={resetForm}>
                    Reset
                </Button>

                <Button onClick={exitRegister}>
                    Cancel
                </Button>

            </DialogActions>
            </Dialog>
            </>
        
        )
  
}
