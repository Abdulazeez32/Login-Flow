import { useQuery } from "@tanstack/react-query";

import { useState } from "react";
export default function ProfilePage({ user }) {
  const [viewOpen,setViewOpen]=useState(false);
   const [userRoles, setUserRoles] = useState({}); 
   const {
    handleSubmit: editSubmit,
    control: editControl,
    reset: resetEdit
  } = useForm();
  const { data: users = [] } = useQuery({
    queryKey: ["users"],
    queryFn: fetchUsers
  });
  return (
    <div>
      <h2>User Info</h2>

      <Dialog open={viewOpen} onClose={() => setViewOpen(false)} fullWidth>
        <DialogTitle>User Info</DialogTitle>
        <DialogContent>
          {user && (
            <div style={{ lineHeight: "2" }}>
              <p><b>Role:</b> {user.role}</p>
              <p><b>Username:</b> {user.username}</p>
              <p><b>Password:</b> {user.password}</p>
              <p><b>Email:</b> {user.email}</p>
              <p><b>Phone:</b> {user.phone}</p>
              <p><b>Address:</b> {user.address}</p>
              
            </div>
          )}
        </DialogContent>

        <DialogActions>

          <Button onClick={() => setViewOpen(false)}>
            Back
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}