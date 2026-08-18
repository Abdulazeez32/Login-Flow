import { useState } from "react";
import { TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import { useForm } from "react-hook-form";
import { ToastContainer, toast } from "react-toastify";
export default function Pract() {
  const [open, setOpen] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm();
  const onSubmit = (data) => {
    toast.info(`Hello  ${data.name}`)
    console.log(data);
    reset();
    setOpen(false);
  };
  const clear = () => {
    reset();
  };
  const close = () => {
    reset();
    setOpen(false);
  };
  return (
    <>
      <ToastContainer autoClose={2500} position="top-center" />
      <Button onClick={() => setOpen(true)}>Open it</Button>
      <Dialog open={open} onClose={close} fullWidth>
        <DialogTitle>Edit User Data</DialogTitle>
        <DialogContent>
          <TextField
            margin="dense"
            label="Name"
            fullWidth
            {...register("name", {
              required: "Username is required"
            })}
            error={!!errors.name}
            helperText={errors.name?.message}
          />
          <TextField
            margin="dense"
            label="Email"
            fullWidth
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                message: "Invalid email address"
              }
            })}
            error={!!errors.email}
            helperText={errors.email?.message}
          />
          <TextField
            margin="dense"
            label="Password"
            type="password"
            fullWidth
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters"
              }
            })}
            error={!!errors.password}
            helperText={errors.password?.message}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleSubmit(onSubmit)}>Submit</Button>
          <Button onClick={clear}>Reset</Button>
          <Button onClick={close}>Close</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}