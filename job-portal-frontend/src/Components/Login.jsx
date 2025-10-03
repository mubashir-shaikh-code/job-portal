import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import {
  TextField,
  Button,
  Typography,
  InputAdornment,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import PersonIcon from "@mui/icons-material/Person";
import EmailIcon from "@mui/icons-material/Email";
import LockIcon from "@mui/icons-material/Lock";
import image from "../assets/1.jpg";

// Validation schemas
const signupSchema = yup.object().shape({
  name: yup.string().required("Full Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

const loginSchema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
});

export default function LoginForm() {
  const [isSignup, setIsSignup] = useState(true);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(isSignup ? signupSchema : loginSchema),
  });

  const onSubmit = async (data) => {
    try {
      const endpoint = isSignup ? "/api/auth/register" : "/api/auth/login";

      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage(result.message || "Success");

        if (result.user) {
          // Save user to localStorage
          localStorage.setItem("user", JSON.stringify(result.user));

          // 🔥 Trigger custom storage event so Navbar updates instantly
          window.dispatchEvent(new Event("storage"));

          // Role-based navigation
          if (result.user.role === "admin") {
            navigate("/admin");
          } else {
            navigate("/");
          }
        }

        reset();
      } else {
        setMessage(result.message || "Something went wrong");
      }
    } catch (error) {
      console.error("Submission error:", error);
      setMessage("Server error");
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left side - image */}
      <div
        className="hidden md:flex w-1/2 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${image})` }}
      ></div>

      {/* Right side - form */}
      <div className="flex w-full md:w-1/2 justify-center items-center bg-gray-50">
        <div className="w-full max-w-md p-8 space-y-6">
          <Typography
            variant="h4"
            sx={{ mb: 2 }}
            className="text-center font-bold"
          >
            {isSignup ? "Sign Up" : "Sign In"}
          </Typography>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {isSignup && (
              <TextField
                fullWidth
                placeholder="Full Name"
                variant="outlined"
                {...register("name")}
                error={!!errors.name}
                helperText={errors.name?.message}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <PersonIcon />
                    </InputAdornment>
                  ),
                }}
              />
            )}

            <TextField
              fullWidth
              placeholder="Email"
              variant="outlined"
              {...register("email")}
              error={!!errors.email}
              helperText={errors.email?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <EmailIcon />
                  </InputAdornment>
                ),
              }}
            />

            <TextField
              fullWidth
              type="password"
              placeholder="Password"
              variant="outlined"
              {...register("password")}
              error={!!errors.password}
              helperText={errors.password?.message}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LockIcon />
                  </InputAdornment>
                ),
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ backgroundColor: "#607D8B", mt: 2 }}
            >
              {isSignup ? "Sign Up" : "Sign In"}
            </Button>
          </form>

          {message && (
            <Typography
              variant="body2"
              color="primary"
              className="text-center"
            >
              {message}
            </Typography>
          )}

          <div className="text-center">
            <Typography variant="body2">
              {isSignup
                ? "Already have an account?"
                : "Don't have an account?"}{" "}
              <button
                className="text-blue-600 hover:underline"
                onClick={() => {
                  setIsSignup(!isSignup);
                  setMessage("");
                  reset();
                }}
              >
                {isSignup ? "Sign In" : "Sign Up"}
              </button>
            </Typography>
          </div>
        </div>
      </div>
    </div>
  );
}
