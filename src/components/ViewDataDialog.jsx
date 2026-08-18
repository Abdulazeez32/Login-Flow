import React from "react";
import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { useSelector } from "react-redux";

export default function ViewDataDialog({ open, setOpen }) {
  const { user, role } = useSelector((state) => state.auth);
  if (!user) return null;
  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
      <DialogTitle><b>{user.username} </b>Bio Data</DialogTitle>
      <DialogContent>
        <p><strong>Id: </strong>{user.id}</p>
        <p><strong>Role: {user.role}</strong> </p>
        <p><strong>Username:</strong> {user.username}</p>
        {role === "user" && (
          <p><strong>Password:</strong> {user.password}</p>
        )}
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Address:</strong> {user.address}</p>
        
      </DialogContent>
    </Dialog>
  );
}