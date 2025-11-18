import { Box, Button, Stack, Typography } from '@mui/material'
import React from 'react'
import { IoEnterOutline } from "react-icons/io5";
import Testimonial from '../components/Testimonial';
import WatchlistFooter from '../components/WatchlistFooter';
function LandingPage() {
  
  return (
    <div>
      {/* Banner Section */}
      <section className='bgimg'>

        <Stack
          direction="row"
          spacing={2}
          sx={{
            justifyContent: "center",
            alignItems: "center",
            paddingTop: "200px"
          }}>
            <div style={{color : "#FCF5EE", textAlign:"center", border: "none", boxShadow:"4px 3px 6px 5px #FCF5EE", padding:"50px", height:"100px"}}>
              
              <h1 style={{marginBottom: "9px",}} >Save It. Watch It. Remember It.</h1>
              <h3 style={{marginLeft: "15px",marginBottom:"9px " }} >Turn your watching habits into memories.</h3>
              <Button color='#FCF5EE'sx={{":hover":{outline:"2px solid #FCF5EE", outlineOffset: '3px',}, outline:"2px solid #FCF5EE", }} >Open Your Vault  <IoEnterOutline style={{marginLeft:"5px", fontSize:"25px", fontWeight:"bolder"}}/></Button>
            </div>
        </Stack>

      </section>
      <section>
        <Typography variant='h3' sx={{color : "#850E35", textAlign:"center", paddingTop:"50px", textShadow: "2px 2px 6px rgba(133, 14, 53, 0.6)"}}>Behind the Vault: What Makes It Magic</Typography>
        <Box sx={{display:'flex', justifyContent: "center",
            alignItems: "center",
            paddingTop: "100px", gap:4}}>
          <div style={{color : "#850E35", textAlign:"center", border: "none", boxShadow:"4px 3px 6px 5px #850E35", padding:"50px", height:"100px", width: "300px",       // ✅ fixed width
        // ✅ fixed height
    overflow: "hidden",}}>
              
              <h1 style={{marginBottom: "9px",}} > Screen Shelf
</h1>
              <h3 style={{marginLeft: "15px",marginBottom:"9px " }} >Your spotlight zone </h3>
              <h4 style={{marginLeft: "15px",marginBottom:"9px " }}>where new discoveries await their first screening.</h4>
            </div> 
            <div style={{color : "#850E35", textAlign:"center", border: "none", boxShadow:"4px 3px 6px 5px #850E35", padding:"50px", height:"100px", width: "300px",       // ✅ fixed width
          // ✅ fixed height
    overflow: "hidden",}}>
              
              <h1 style={{marginBottom: "9px",}} >  Watched Shelf
</h1>
              <h3 style={{marginLeft: "15px",marginBottom:"9px " }} >A gallery of memories </h3>
              <h4 style={{marginLeft: "15px",marginBottom:"9px " }}> every film you've lived, logged, and loved.</h4>
              
            </div> 
        </Box>
        <Box sx={{display:'flex', justifyContent: "center",
            alignItems: "center",
            paddingTop: "100px", gap:4}}>
          <div style={{color : "#850E35", textAlign:"center", border: "none", boxShadow:"4px 3px 6px 5px #850E35", padding:"50px", height:"100px", width: "300px",       // ✅ fixed width
         // ✅ fixed height
    overflow: "hidden",}}>
              
              <h1 style={{marginBottom: "9px",}} >  Queued Shelf
</h1>
              <h3 style={{marginLeft: "15px",marginBottom:"9px " }} >Your cinematic runway </h3>
              <h4 style={{marginLeft: "15px",marginBottom:"9px " }}>stories lined up, ready for takeoff.</h4>
            </div> 
           <div style={{color : "#850E35", textAlign:"center", border: "none", boxShadow:"4px 3px 6px 5px #850E35", padding:"50px", height:"100px", width: "300px",       // ✅ fixed width
         // ✅ fixed height
    overflow: "hidden",}}>
              
              <h1 style={{marginBottom: "9px",}} > Curated Shelf
</h1>
              <h3 style={{marginLeft: "15px",marginBottom:"9px " }} > A personal museum </h3>
              <h4 style={{marginLeft: "15px",marginBottom:"9px ", textAlign: "center" }}>handpicked gems that reflect your taste, mood, and magic.</h4>
            </div> 
        </Box>
      </section>
      <Testimonial />
            <WatchlistFooter />
    </div>
  )
}

export default LandingPage