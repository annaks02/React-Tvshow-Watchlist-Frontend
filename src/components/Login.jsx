import React from 'react'
import { useState } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, Button, FormControlLabel, Checkbox
} from "@mui/material";
import { loginUser, registerUser } from '../services/allAPIs';



function Login() {
  const [open, setOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: "", password: "", email: "" });

  const currentUser = JSON.parse(localStorage.getItem("user"));
  if (currentUser) return null; // hide login if already logged in

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  
  const handleSubmit = async () => {
    try {
      if (isLogin) {
        // LOGIN
        const res = await loginUser(formData.username, formData.password);

        if (res.data.length > 0) {
          const user = res.data[0];
          alert(`Welcome, ${user.username}`);
          localStorage.setItem("user", JSON.stringify(user));
          
        } else {
          alert("Invalid credentials");
        }
      } else {
        // REGISTER
        await registerUser( {
          username: formData.username,
          email: formData.email,
          password: formData.password
        });
        alert("Registration successful!");
      }
    } catch (err) {
      console.error("Auth error:", err);
      alert("Something went wrong. Please try again.");
    }

    setOpen(false);
  };


  return (
    <div>
      <Button variant="contained" onClick={() => setOpen(true)}>Open Login</Button>
      <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{
    sx: {
      width: 400,         
      height: 'auto',     
      maxHeight: '80vh',  
      borderRadius: 3,
      padding: 2, 
    }
  }}>
        <DialogTitle >{isLogin ? "Login" : "Register"}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <TextField
            label="Username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          {!isLogin && (
            <TextField
              label="Email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          )}
          <TextField
            label="Password"
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {isLogin && <FormControlLabel control={<Checkbox />} label="Remember me" />}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setIsLogin(!isLogin)} sx={{color:'#850E35'}}>
            {isLogin ? "Need an account? Register" : "Already registered? Login"}
          </Button>
          <Button variant="contained" onClick={handleSubmit}  sx={{
    backgroundColor: '#850E35',
    color: '#fff',
    '&:hover': {
      backgroundColor: '#6e0c2c',
    },
    textTransform: 'none',
  }}
>
            {isLogin ? "Login" : "Register"}
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  )
}

export default Login