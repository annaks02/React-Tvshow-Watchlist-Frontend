import React from 'react'
import CardMedia from '@mui/material/CardMedia';
import Rating from '@mui/material/Rating';
import { Card } from '@mui/material';
import { useState } from 'react'; // ✅ Add this
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import IconButton from "@mui/material/IconButton";
import { Button } from "@mui/material";
import { DialogTitle } from "@mui/material";
import { DialogContent } from "@mui/material";
import { DialogActions } from "@mui/material";
import { Dialog } from "@mui/material";
import { IoMdAddCircle } from "react-icons/io";
import { TextField } from "@mui/material";
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { useEffect } from 'react';
import { addtoWatchlist, deleteFromWatchlist, updateWatchlist } from '../services/allAPIs';
import { RiDeleteBin6Line } from "react-icons/ri";

function Planned({ shows, setShows, }) {
    // const [shows, setShows] = useState([]);
    const [open, setOpen] = useState(false);
    const currentUser = JSON.parse(localStorage.getItem("user"));
    const [selectedMovie, setSelectedMovie] = useState(null);
    const [updateOpen, setUpdateOpen] = useState(false);
    const [watchlist, setWatchlist] = useState([]);
    const handleAdd = async () => {
        const movieToAdd = {
            ...newMovie,
            rating: 0,
            status: 'Planned',
            userId: currentUser?.id,
            posterUrl: newMovie.posterUrl || `https://placehold.co/250x140?text=${newMovie.title}`
        };

        const res = await addtoWatchlist(movieToAdd);
        if (res.status === 201) {
            setShows(prev => [...prev, res.data]);
            setOpen(false);
            setNewMovie({
                title: '',
                genre: '',
                language: '',
                category: '',
                image: '',
                rating: 0,
                status: 'Planned',
                userId: currentUser?.id
            });
        } else {
            alert("Failed to add movie.");
        }
    };

    const handleUpdate = (id) => {
        const movie = shows.find(show => show.id === id);
        setSelectedMovie(movie);
        setUpdateOpen(true);
    };

    const handleUpdateSubmit = async () => {
        const updatedMovie = {
            ...selectedMovie,
            status: "completed",
            rating: selectedMovie.rating,
            userId: currentUser?.id
        };

        const res = await updateWatchlist(selectedMovie.id, updatedMovie);
        if (res.status === 200) {
            setShows(prev =>
                prev.map(show => (show.id === selectedMovie.id ? updatedMovie : show))
            );
            setUpdateOpen(false);
            setSelectedMovie(null);
        } else {
            alert("Failed to update movie.");
        }

    };
    // useEffect(() => {
    //     const fetchPlannedMovies = async () => {
    //         const res = await getWatchlistByUser(currentUser?.id);
    //         if (res.status === 200) {
    //             const planned = res.data.filter(item => item.status?.toLowerCase() === 'planned');
    //             setShows(planned);
    //         } else {
    //             console.error("Failed to fetch planned movies");
    //         }
    //     };
    //     fetchPlannedMovies();
    // }, []);


    const [newMovie, setNewMovie] = useState({
        title: '',
        genre: '',
        language: '',
        category: '',
        posterUrl: '',
        rating: 0,
        status: 'Planned',
        userId: currentUser?.id
    });


    const handleChange = (e) => {
        const { name, value } = e.target;
        setNewMovie((prev) => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", "react_tvshow_watchlist_upload"); // your Cloudinary preset

        // Optional: create a clean public_id based on title
        const publicId = `dashboard/${newMovie.title.toLowerCase().replace(/\s+/g, '-')}`;
        formData.append("public_id", publicId);

        try {
            const res = await fetch("https://api.cloudinary.com/v1_1/dalqlmena/image/upload", {
                method: "POST",
                body: formData,
            });

            const data = await res.json();
            setNewMovie(prev => ({ ...prev, posterUrl: data.secure_url }));
        } catch (err) {
            console.error("Cloudinary upload failed:", err);
        }
    };

    const handleDelete = async (show) => {
        const confirm = window.confirm(`Delete "${show.title}" from watchlist?`);
        if (!confirm) return;

        try {
            await deleteFromWatchlist(show.id);
            setWatchlist(prev => prev.filter(item => item.id !== show.id));
        } catch (err) {
            console.error("Error deleting from watchlist:", err);
            alert("Something went wrong.");
        }
    };
    return (
        <div>
            <Box sx={{ p: 3 }}>

                {/* Show Cards */}
                <Box sx={{ display: "flex", flexWrap: "wrap" }}>




                    {shows

                        .map(show => (
                            <Card key={show.id} sx={{ maxWidth: 250, margin: 2 }}>
                                {/* Poster Image */}
                                <CardMedia
                                    component="img"
                                    height="250"
                                    sx={{ width: 200, objectFit: 'cover', objectPosition: 'center' }}
                                    image={show.image} // Make sure this is a valid image URL
                                    alt={`${show.title} poster`}
                                />

                                <CardContent>
                                    {/* Title */}
                                    <Typography variant="h6" gutterBottom>
                                        {show.title}
                                    </Typography>

                                    {/* Category */}
                                    <Typography variant="body2" color="text.secondary">
                                        Category: {show.category}
                                    </Typography>

                                    {/* Genre */}
                                    <Typography variant="body2" color="text.secondary">
                                        Genre: {show.genre}
                                    </Typography>

                                    {/* Language */}
                                    <Typography variant="body2" color="text.secondary">
                                        Language: {show.language}
                                    </Typography>

                                    {/* Status */}
                                    <Typography variant="body2" color="text.secondary">
                                        Status: {show.status}
                                    </Typography>

                                    {/* Rating */}
                                    <Box sx={{ mt: 1 }}>
                                        <Rating value={show.rating} readOnly precision={0.5} />
                                    </Box>


                                    {/* Update Button for Planned Movies */}
                                    {show.status.toLowerCase() === 'planned' && (
                                        <Box sx={{ mt: 2, display: 'flex', gap: 2 }}>
                                            <Button variant="outlined" size="small" onClick={() => handleUpdate(show.id)}>
                                                Update
                                            </Button>
                                            <Dialog open={updateOpen} onClose={() => setUpdateOpen(false)} BackdropProps={{
                                                sx: {

                                                    backgroundColor: 'rgba(255, 255, 255, 0.1)'

                                                }
                                            }} PaperProps={{
    sx: {
      width: 400,         
      height: 'auto',     
      maxHeight: '80vh',  
      borderRadius: 3,
      padding: 2,
    }
  }}
                                            >
                                                <DialogTitle sx={{mx:'auto'}}>Update Movie</DialogTitle>
                                                <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 , mx:'auto'}}>
                                                    {selectedMovie && (
                                                        <>
                                                            <CardMedia
        component="img"
        image={
          selectedMovie.image ||
          `https://placehold.co/250x140?text=${selectedMovie.title || 'Movie'}`
        }
        alt={`${selectedMovie.title} poster`}
        sx={{
          height: 250,
          width: 200,
          objectFit: 'cover',
          objectPosition: 'center',
          borderRadius: 2,
          boxShadow: 2
        }}
      />

                                                            <Typography variant="h6">{selectedMovie.title}</Typography>

                                                            <Typography>Status: Completed</Typography>

                                                            <Rating
                                                                value={selectedMovie.rating}
                                                                onChange={(e, newValue) =>
                                                                    setSelectedMovie(prev => ({ ...prev, rating: newValue }))
                                                                }
                                                                precision={0.5}
                                                            />
                                                        </>
                                                    )}
                                                </DialogContent>
                                                <DialogActions sx={{mx:'auto'}}>
                                                    <Button onClick={() => setUpdateOpen(false)} sx={{color:'#850E35'}}>Cancel</Button>
                                                    <Button variant="contained" onClick={handleUpdateSubmit} sx={{color:'white', backgroundColor:'#850E35'}}>Save</Button>
                                                </DialogActions>
                                            </Dialog>
                                            <Button
                                                variant="outlined"
                                                color="error"
                                                size="small"

                                                onClick={() => handleDelete(show)}
                                            >
                                                <RiDeleteBin6Line />
                                            </Button>
                                        </Box>
                                    )}


                                </CardContent>
                            </Card>
                        ))}


                    {/* Add Movie Form */}
                    <Box sx={{
    border: '2px dashed #850E35', // dashed border with primary color
    width: 200,                   // fixed width
    height: 490,                  // fixed height
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 2,             // optional: rounded corners
    cursor: 'pointer',            // optional: hover feedback
    mt:2, py:2
  }}
>
                        <IconButton  onClick={() => setOpen(true)} sx={{color:"#850E35"}}>
                            <IoMdAddCircle />
                        </IconButton>
                        <Dialog open={open} onClose={() => setOpen(false)}>
                            <DialogTitle>Add New Movie</DialogTitle>
                            <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                                <TextField label="Title" name="title" value={newMovie.title} onChange={handleChange} autoFocus />
                                <TextField label="Genre" name="genre" value={newMovie.genre} onChange={handleChange} />
                                <TextField label="Language" name="language" value={newMovie.language} onChange={handleChange} />
                                <TextField label="Category" name="category" value={newMovie.category} onChange={handleChange} />
                                <Select name="status" value="planned" disabled>
                                    <MenuItem value="planned">Planned</MenuItem>
                                </Select>
                                {newMovie.status === "completed" && (
                                    <Rating
                                        value={newMovie.rating}
                                        onChange={(e, newValue) => setNewMovie(prev => ({ ...prev, rating: newValue }))}
                                        precision={0.5}
                                        readOnly
                                    />
                                )}
                                <Button variant="outlined" component="label">
                                    Upload Poster
                                    <input type="file" hidden accept="image/*" onChange={handleImageUpload} />
                                </Button>
                                <CardMedia
                                    component="img"
                                    height="140"
                                    image={newMovie.posterUrl || `https://placehold.co/250x140?text=${newMovie.title || 'Movie'}`}
                                    alt="Movie Poster"
                                />
                            </DialogContent>
                            <DialogActions>
                                <Button onClick={() => setOpen(false)}>Cancel</Button>
                                <Button variant="contained" onClick={handleAdd}>Add Movie</Button>
                            </DialogActions>
                        </Dialog>
                    </Box>
                </Box>

            </Box>
        </div>
    )
}

export default Planned