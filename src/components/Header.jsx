import React from 'react'
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import MenuIcon from '@mui/icons-material/Menu';
import { Avatar } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
import { useState, useEffect } from "react";
import {
  Dialog, DialogTitle, DialogContent, DialogActions,
  TextField, FormControlLabel, Checkbox
} from "@mui/material";
import { getAllUsers, loginUser, registerUser } from '../services/allAPIs';
import Swal from 'sweetalert2';


function Header({ user, setUser }) {


  const [open, setOpen] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ username: "", password: "", email: "" });
  const navigate = useNavigate();


  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) setUser(JSON.parse(user));
  }, []);

  const handleSubmit = async () => {
    const { username, password, email } = formData;

    // Basic validation
    if (!username || !password || (!isLogin && !email)) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      if (isLogin) {
        const res = await loginUser(username, password);
        if (res.data.length > 0) {
          const user = res.data[0];
          localStorage.setItem("user", JSON.stringify(user));
          setUser(user);
          Swal.fire({
            icon: 'success',
            title: `Welcome, ${user.username}`,
            showConfirmButton: false,
            timer: 2000
          });

          navigate("/dashboard");
        } else {
          Swal.fire({
            icon: 'error',
            title: 'Invalid credentials',
            text: 'Please check your username and password.',
          });

        }
      } else {
        const allUsersRes = await getAllUsers();
      const allUsers = allUsersRes.data;

      const alreadyExists = allUsers.some(
        u =>
          u.username.toLowerCase() === username.toLowerCase() ||
          u.email.toLowerCase() === email.toLowerCase()
      );

      if (alreadyExists) {
        Swal.fire({
          icon: 'error',
          title: 'User already registered',
          text: 'Try logging in instead.',
        });
        return;
      }

      await registerUser({ username, email, password });
      Swal.fire({
        icon: 'success',
        title: 'Registration successful!',
        text: 'You can now log in with your credentials.',
        showConfirmButton: false,
        timer: 2000,
      });
      setIsLogin(true);

        

      }
    } catch (err) {
      console.error("Auth error:", err.message || err);
      alert("Something went wrong. Please try again.");
    }

    setOpen(false);
  };


  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  return (
    <div>
      <Box sx={{ flexGrow: 1 }}>
        <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: '#850E35' }}>
          <Toolbar>
            <Avatar variant='square' sx={{ width: 50, marginRight: 2 }} src='/head.png' />
            <Typography color='#FCF5EE' variant="h5" component="div" sx={{ flexGrow: 1, fontWeight: 500, }}>
              ShowValut
            </Typography>

            {user ? (
              <>
                <Typography sx={{ color: "#FCF5EE", marginRight: 2 }}>
                  Welcome, {user.username}
                </Typography>
                <Link to={'/dashboard'} sx={{ textDecoration: 'none' }}><Button sx={{ color: "#FCF5EE" }} >Your Valut</Button></Link>
                <Link to={'/'} sx={{ textDecoration: 'none' }}><Button sx={{ color: "#FCF5EE" }} >Home</Button></Link>
                <Button sx={{ color: "#FCF5EE" }} onClick={handleLogout}>Logout</Button>
              </>
            ) : (
              <Button sx={{ color: "#FCF5EE" }} onClick={() => setOpen(true)}>Login</Button>
            )}


          </Toolbar>
        </AppBar>

        {/* Login/Register Dialog */}
        <Dialog open={open} onClose={() => setOpen(false)} PaperProps={{
          sx: {
            width: 400,
            height: 'auto',
            maxHeight: '80vh',
            borderRadius: 3,
            padding: 2,
          }
        }}>
          <DialogTitle sx={{ color: '#850E35', textAlign: "center" }}>{isLogin ? "Login" : "Register"}</DialogTitle>
          <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
            <TextField
              autoFocus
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
          <DialogActions >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
              <Button onClick={() => setIsLogin(!isLogin)} sx={{ color: '#850E35' }}>
                {isLogin ? "Need an account? Register" : "Already registered? Login"}
              </Button>
              <Button variant="contained" onClick={handleSubmit}
                disabled={!formData.username || !formData.password || (!isLogin && !formData.email)}
                sx={{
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
            </Box>
          </DialogActions>
        </Dialog>

      </Box>
    </div>
  )
}

export default Header