import React from 'react'
import CardMedia from '@mui/material/CardMedia';
import Rating from '@mui/material/Rating';
import { Card, FormControl } from '@mui/material';
import { useState, useEffect } from 'react'; // ✅ Add this
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import PropTypes from 'prop-types';
import { addtoWatchlist, getRecommendations } from '../services/allAPIs';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import DialogActions from '@mui/material/DialogActions';
import { getWatchlistByUser } from '../services/allAPIs';
import Dashboard from '../pages/Dashboard';
import { IoAddCircleSharp } from "react-icons/io5";
import { MdDownloadDone } from "react-icons/md";
import Swal from 'sweetalert2';
function Recommands() {

    const [searchTerm, setSearchTerm] = useState("");
    // 1. Initial collection
    const [recommendations, setRecommendations] = useState([]);
    const [open, setOpen] = useState(false);
    const [selectedShow, setSelectedShow] = useState(null);
    const [status, setStatus] = useState("planned");
    const [rating, setRating] = useState(0);
    const [watchlist, setWatchlist] = useState([]);

    const currentUser = JSON.parse(localStorage.getItem("user"));



    useEffect(() => {
        const fetchWatchlist = async () => {
            const res = await getWatchlistByUser(currentUser?.id);
            if (res.status === 200) {
                setWatchlist(res.data);
            }

        };
        fetchWatchlist();
    }, []);

     
     
   const filterShows = (shows) => {
  const query = searchTerm.trim().toLowerCase();
  return shows.filter(show =>
    (show.title?.toLowerCase() || '').includes(query) ||
    (show.genre?.toLowerCase() || '').includes(query) ||
    (show.language?.toLowerCase() || '').includes(query)
  );
};

    const handleAdd = (show) => { setSelectedShow(show); setStatus("planned"); setRating(0); setOpen(true); };

   const handleSubmit = async () => {
  const watchItem = {
    recommendationId: selectedShow.id,
    title: selectedShow.title,
    genre: selectedShow.genre,
    language: selectedShow.language,
    category: selectedShow.category,
    image: selectedShow.image || `https://placehold.co/250x140?text=${selectedShow.title}`,
    status,
    rating: status === "planned" ? 0 : rating,
    userId: currentUser?.id
  };

  const res = await addtoWatchlist(watchItem);
  console.log("Sending to backend:", watchItem);

  if (res.status === 201) {
  Swal.fire({
    icon: 'success',
    title: 'Added to watchlist!',
    showConfirmButton: false,
    timer: 2000
  });
  setWatchlist(prev => [...prev, watchItem]);
  setOpen(false);
} else {
  Swal.fire({
    icon: 'error',
    title: 'Failed to add',
    text: 'Please try again later.',
  });
}

};



    useEffect(() => {
        const fetchData = async () => {
            const res = await getRecommendations();
            if (res.status === 200) {
                setRecommendations(res.data);
            } else {
                console.error("Failed to fetch recommendations");
            }
        };
        fetchData();
    }, []);

    const filteredWatchlist = filterShows(watchlist);
const filteredRecommendations = filterShows(recommendations);

    return (
        <div>
            <Box sx={{ display: 'flex',marginBottom: 3, padding: 2, width: '100%',  flex:1}}>
  <input
    type="text"
    placeholder="Search by title, genre, or language"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    style={{
      width: '100%',
      padding: '10px',
      fontSize: '16px',
      borderRadius: '4px',
      border: '1px solid #ccc'
    }}
  />
  {searchTerm && (
    <Button
      onClick={() => setSearchTerm("")}
      variant="outlined"
      sx={{ marginLeft: 2 }}
    >
      Clear
    </Button>
  )}

  
</Box>

           <Box sx={{ display: "flex", flexWrap: "wrap" }}>
  {searchTerm ? (
    <>
      {/* 🎬 From Your Dashboard */}
      <Typography variant="h6" sx={{ width: '100%', mt: 2 }}>🎬 From Your Dashboard</Typography>
      {filteredWatchlist.length > 0 ? (
        filteredWatchlist.map(show => (
          <Card key={`watchlist-${show.title}-${show.language}`} sx={{ maxWidth: 250, margin: 2 }}>
            <CardMedia component="img" height="250" sx={{ width: 200, objectFit: 'cover', objectPosition:'center'}} image={show.image} alt={show.title} />
            <CardContent>
              <Typography variant="h6">{show.title}</Typography>
              <Typography variant="body2">Genre: {show.genre}</Typography>
              <Typography variant="body2">Language: {show.language}</Typography>
              <Typography variant="body2">Category: {show.category}</Typography>
              <Button variant="outlined" size="small" disabled sx={{ mt: 1 }}>Already Added</Button>
            </CardContent>
          </Card>
        ))
      ) : (
        <Typography sx={{ marginLeft: 2 }}>No matches in your dashboard.</Typography>
      )}

      {/* 🌟 From Recommendations */}
      <Typography variant="h6" sx={{ width: '100%', mt: 4 }}>🌟 From Recommendations</Typography>
      {filteredRecommendations.length > 0 ? (
        filteredRecommendations.map(show => {
          const alreadyAdded = watchlist.some(item =>
            item.title === show.title &&
            item.language === show.language &&
            item.category === show.category
          );

          return (
            <Card key={`rec-${show.title}-${show.language}`} sx={{ maxWidth: 250, margin: 2 }}>
              <CardMedia component="img" height="250" sx={{ width: 200, objectFit: 'cover', objectPosition:'center'}} image={show.image} alt={show.title} />
              <CardContent>
                <Typography variant="h6">{show.title}</Typography>
                <Typography variant="body2">Genre: {show.genre}</Typography>
                <Typography variant="body2">Language: {show.language}</Typography>
                <Typography variant="body2">Category: {show.category}</Typography>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleAdd(show)}
                  sx={{ mt: 1 }}
                  disabled={alreadyAdded}
                >
                  {alreadyAdded ? "Already Added" : "Add"}
                </Button>
              </CardContent>
            </Card>
          );
        })
      ) : (
        <Typography sx={{ marginLeft: 2 }}>No matches in recommendations.</Typography>
      )}
    </>
  ) : (
    // Default view when no search term
    recommendations.map(show => {
      const alreadyAdded = watchlist.some(item =>
        item.title === show.title &&
        item.language === show.language &&
        item.category.toLowerCase() === show.category.toLowerCase()
      );

      return (
        <Card key={show.id} sx={{ maxWidth: 250, margin: 2 }}>
          <CardMedia component="img" height="250" sx={{ width: 200, objectFit: 'cover', objectPosition:'center'}} image={show.image} alt={show.title} />
          <CardContent>
            <Typography variant="h6">{show.title}</Typography>
            <Typography variant="body2">Genre: {show.genre}</Typography>
            <Typography variant="body2">Language: {show.language}</Typography>
            <Typography variant="body2">Category: {show.category}</Typography>
            <Button
             variant='outlined'
              size="small"
              onClick={() => handleAdd(show)}
              sx={{ mt: 1, py:1 }}
              disabled={alreadyAdded}
            >
              {alreadyAdded ? <MdDownloadDone size={'20'} /> : <IoAddCircleSharp size={'20'} />}
            </Button>
            <Dialog open={open} onClose={() => setOpen(false)} BackdropProps={{
                                                sx: {

                                                    backgroundColor: 'rgba(255, 255, 255, 0.1)'

                                                }
                                            }} PaperProps={{
    sx: {
      width: 400,         
      height: 'auto',     
      maxHeight: '80vh',  
      borderRadius: 3,
      padding: 2
    }
  }}
>
  <DialogTitle sx={{ mx:'auto'}}>Add to Watchlist</DialogTitle>
  <DialogContent sx={{mx:'auto'}}>
    {selectedShow && (
      <>
        
        <CardMedia
          component="img"
          image={
            selectedShow.image ||
            `https://placehold.co/250x140?text=${selectedShow.title || 'Movie'}`
          }
          alt={`${selectedShow.title} poster`}
          sx={{
            height: 250,
            width: 200,
            objectFit: 'cover',
            objectPosition: 'center',
            borderRadius: 2,
            boxShadow: 2, mx:'auto'
          }}
        />
        <Typography variant="h6" sx={{ mx:'auto', mt:1}}>{selectedShow.title} </Typography>
      </>
    )}

    <Box sx={{display:'flex', gap:2}}>
      <Typography sx={{ mt: 1 }}>Status:</Typography>
      <FormControl size='small'>
         <Select
        value={status}
        onChange={(e) => setStatus(e.target.value)}
      
        sx={{  }}
      >
        <MenuItem value="planned">Planned</MenuItem>
        <MenuItem value="completed">Completed</MenuItem>
      </Select>
      </FormControl>
     
    </Box>

    {status === "completed" && (
      <>
      
        <Typography sx={{ mt: 1 }}>Rating:</Typography>
        <Rating
          value={rating}
          onChange={(e, newValue) => setRating(newValue)}
        />
      </>
    )}
  </DialogContent>

  <DialogActions sx={{mx:'auto'}}>
    <Button onClick={() => setOpen(false)}>Cancel</Button>
    <Button onClick={handleSubmit} variant="contained" color="primary">
      Add to Watchlist
    </Button>
  </DialogActions>
</Dialog>
          </CardContent>
        </Card>
      );
    })
  )}
</Box>
        </div>
    )
}

export default Recommands