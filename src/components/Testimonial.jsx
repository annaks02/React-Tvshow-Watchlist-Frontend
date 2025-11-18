import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import "swiper/css";

import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css/navigation";
import "swiper/css/pagination";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { IoIosArrowForward } from "react-icons/io";
import {
  Card,
  CardContent,
  Typography,
  Box,
  Rating,
} from "@mui/material";

const testimonials = [
  {
    name: "Priya",
    feedback: "ShowaVault makes tracking my favorite series effortless!",
    rating: 5,
  },
  {
    name: "Arjun",
    feedback: "I love the clean design and carousel for featured shows.",
    rating: 4.5,
  },
  {
    name: "Meera",
    feedback: "Finally, a watchlist app that feels modern and intuitive.",
    rating: 4,
  },
  {
    name: "Ravi",
    feedback: "The filter drawer is genius — I can find exactly what I’m in the mood for.",
    rating: 4.8,
  },
  {
    name: "Sneha",
    feedback: "PDF export makes my watchlist feel polished.",
    rating: 4.6,
  },
  {
    name: "Dev",
    feedback: "Love the trash and restore logic — it’s thoughtful and complete.",
    rating: 4.7,
  },
  {
    name: "Ananya",
    feedback: "The curated shelf feels like my own private museum of cinematic gems.",
    rating: 5,
  },
  {
    name: "Karan",
    feedback: "Poster uploads and fallback images make the dashboard feel alive.",
    rating: 4.4,
  },
  {
    name: "Isha",
    feedback: "ShowaVault is more than a tracker — it’s a tribute to my taste.",
    rating: 4.9,
  },
];
function Testimonial() {
    
    return (
        <div>
          <Typography variant='h3' sx={{color : "#850E35", textAlign:"center", paddingTop:"100px", textShadow: "2px 2px 6px rgba(133, 14, 53, 0.6)"}}>The Vault, Through Their Eyes</Typography>
           <Box sx={{ maxWidth: 1100, margin: "auto", py: 10, px: 10, pb: 10, position: "relative" ,
            "& .swiper-pagination": {
      position: "absolute",
      bottom: 0,        // 👈 pushes dots below the cards
      textAlign: "center",
      width: "100%",
    },
    "& .swiper-pagination-bullet": {
      backgroundColor: "sienna",   // dot color
      opacity: 0.7,
    },
    "& .swiper-pagination-bullet-active": {
      backgroundColor: "darkred",  // active dot color
      opacity: 1,
    },
           }}>
      <Swiper
        modules={[Navigation, Pagination, Autoplay]} // 👈 include Autoplay here
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        pagination={{ clickable: true }}
        spaceBetween={10}
        slidesPerView={3}
        loop
        autoplay={{ delay: 4000, disableOnInteraction: false }} // 👈 autoplay works now
      >
        {testimonials.map((item, i) => (
          <SwiperSlide key={i}>
            <Card sx={{ p: 2, border: "1px solid #ccc" }}>
              <CardContent>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  "{item.feedback}"
                </Typography>
                <Typography variant="subtitle2" color="text.secondary">
                  — {item.name}
                </Typography>
                <Rating value={item.rating} precision={0.5} readOnly />
              </CardContent>
            </Card>
             </SwiperSlide>
        ))}
      </Swiper>

      {/* Place navigation buttons inside the same Box so they exist before Swiper initializes */}
      <Box className="swiper-button-prev" sx={{ position: "absolute", top: "50%", left: -40,transform: "translateY(-50%)", zIndex: 10, color:'#850E35' }}>
        <IoIosArrowBack />
      </Box>
      <Box className="swiper-button-next" sx={{ position: "absolute", top: "50%",right: -40,transform: "translateY(-50%)",  zIndex: 10, color:'#850E35' }}>
        <IoIosArrowForward />
      </Box>
    </Box>
        </div>
    )
}

export default Testimonial