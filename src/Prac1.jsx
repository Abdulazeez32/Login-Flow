import { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Button, TextField, Box } from "@mui/material";
export default function App6() {

  const emailSchema = yup.object().shape({
    email: yup.string().required("Email is required").email("Enter a valid email"),
  });
  const otpSchema = yup.object().shape({
    otp: yup
      .string()
      .required("OTP is required")
      .matches(/^\d{4}$/, "OTP must be 4 digits"),
  });
  const [step, setStep] = useState(1);
  const [sentOTP, setSentOTP] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(step === 1 ? emailSchema : otpSchema),
  });
  const otp = Math.floor(1000 + Math.random() * 9000).toString();
  const sendOTP = (data) => {
    setSentOTP(otp);
    console.log("Sent OTP:", otp);
    setStep(2);
    reset();
  };
  const verifyOTP = (data) => {
    if (data.otp == sentOTP) {
      toast.success("OTP verified successfully 🎉");
      setStep(1);
      setSentOTP("");
      reset();
    } else {
      toast.error("Invalid OTP! Try again ❌");
    }
  };
  const resend = () => {
    toast.info("OTP Resend successfully");
    setSentOTP(otp);
    console.log("Sent OTP:", otp);
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        gap: 2,
        width: "350px",
        margin: "50px auto",
        padding: 3,
        border: "1px solid #ccc",
        borderRadius: 2,
      }}
    >
      <ToastContainer position="top-right" autoClose={1200} />

      {step === 1 && (
        <>
          <h2><u>Email Verification</u></h2>
          <form onSubmit={handleSubmit(sendOTP)}>
            <TextField
              label="Email"
              fullWidth
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
            />

            <Button type="submit" variant="contained" sx={{ mt: 2 }} fullWidth>
              Send OTP
            </Button>
          </form>
        </>
      )}

      {step === 2 && (
        <>
          <h2>Enter OTP</h2>
          <form onSubmit={handleSubmit(verifyOTP)}>
            <TextField
              label="4-digit OTP"
              fullWidth
              {...register("otp")}
              error={!!errors.otp}
              helperText={errors.otp?.message}
            />

            <Button type="submit" variant="contained" sx={{ mt: 2 }} fullWidth>
              Verify OTP
            </Button>

            <Button
              variant="outlined"
              sx={{ mt: 2 }}
              fullWidth
              onClick={resend}
            >
              Resend OTP
            </Button>
            <Button
              variant="outlined"
              sx={{ mt: 2 }}
              fullWidth
              onClick={() => {
                setStep(1);
                reset();
                toast.info("Close");
              }}
            >
              Close
            </Button>
          </form>
        </>
      )}
    </Box>

  );
}          