import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { fetchUsers, updateUser } from "../api/userApi";
import { useState } from "react";
import { TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem } from "@mui/material";
import { toast } from "react-toastify";

export default function ManageRoles() {
  const { data: users = [] } = useQuery({ queryKey: ["users"], queryFn: fetchUsers });
  const queryClient = useQueryClient();
  const [userRoles, setUserRoles] = useState({});
  const updateMutation = useMutation({ 
    mutationFn: updateUser,
    onSuccess: () => {
      queryClient.invalidateQueries(["users"]);
      toast.success("Role updated successfully");
    }
  });

  return (
    <div>
      <h2>Manage Roles</h2>
      {user?.role === "admin" && (
      <Dialog open={manageRolesOpen} onClose={() => setManageRolesOpen(false)} fullWidth>
        <DialogTitle>Manage User Roles</DialogTitle>
        <DialogContent>
          {users.map(u => (
            <div key={u.id} style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
              <TextField value={u.username} label="Username" disabled fullWidth />
      
              <TextField
                select
                fullWidth
                value={userRoles[u.id] || u.role}
                onChange={(e) =>
                  setUserRoles(prev => ({ ...prev, [u.id]: e.target.value }))
                }
              >
                <MenuItem value="user">User</MenuItem>
                <MenuItem value="admin">Admin</MenuItem>
              </TextField>
      
              <Button
               variant="contained"
                disabled={user.role !== "admin"}
                onClick={() => {
                  if (user.role !== "admin") {
                    toast.error("Only admin can change roles");
                    return;
                  }
              
                  updateMutation.mutate({
                    id: u.id,
                    ...u,
                    role: userRoles[u.id] || u.role
                  });
                }}
              >
                Update
              </Button>
                    </div>
                  ))}
                </DialogContent>
                <DialogActions>
                  <Button onClick={() => setManageRolesOpen(false)}>Close</Button>
                </DialogActions>
              </Dialog>)}
        </div>
      )}
   