import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../api/userApi";
import { TextField, Button, Dialog, DialogTitle, DialogContent, DialogActions, MenuItem } from "@mui/material";
export default function EditProfile() {
  const { data: users = [] } = useQuery({ queryKey: ["users"], queryFn: fetchUsers });

  return (
    <div>
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} fullWidth>
      
              <DialogTitle>Edit Profile</DialogTitle>
      
              <DialogContent>
      
                {["username","password", "email", "phone", "address"].map((field) => (
      
                  <Controller
                    key={field}
                    name={field}
                    control={editControl}
                    render={({ field: input }) => (
      
                      <TextField
                        label={field}
                        margin="normal"
                        fullWidth
                        {...input}
                      />
      
                    )}
                  />
      
                ))}
      
              </DialogContent>
      
              <DialogActions>
      
                <Button
                  variant="contained"
                  onClick={editSubmit(onUpdate)}
                >
                  Update
                </Button>
      
                <Button onClick={() => setEditOpen(false)}>
                  Back
                </Button>
      
              </DialogActions>
      
            </Dialog>
      
          </div>
        );
      }
    