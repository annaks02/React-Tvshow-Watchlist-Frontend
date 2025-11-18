import React from 'react'
import Box from '@mui/material/Box';
import Drawer from '@mui/material/Drawer';
import CssBaseline from '@mui/material/CssBaseline';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import List from '@mui/material/List';
import Typography from '@mui/material/Typography';
import Divider from '@mui/material/Divider';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/MoveToInbox';
import MailIcon from '@mui/icons-material/Mail';
import { useState, useEffect } from "react";
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Recommands from '../components/Recommands';
import Completed from '../components/Completed';
import Planned from '../components/Planned';
import AllList from '../components/AllList';
import { IoFilterSharp } from "react-icons/io5";
import { AccordionDetails, Button, FormGroup, InputLabel, Radio, Tooltip } from '@mui/material';
import { RadioGroup } from '@mui/material';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import Checkbox from '@mui/material/Checkbox';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { getWatchlistByUser } from '../services/allAPIs';
import jsPDF from "jspdf";
import autoTable from 'jspdf-autotable';
import Select from '@mui/material/Select';
import MenuItem from '@mui/material/MenuItem';
import { IoIosPrint } from "react-icons/io";
function Dashboard({ user }) {

    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        const fetchWatchlist = async () => {
            if (user?.id) {
                const res = await getWatchlistByUser(user.id);
                if (res.status === 200) {
                    setShows(res.data);
                } else {
                    console.error("Failed to fetch watchlist");
                }
            }
        };
        fetchWatchlist();
    }, [user]);



    // drawer
    const drawerWidth = 250;

    //filter

    const [shows, setShows] = useState([]);

    const [selectedLanguages, setSelectedLanguages] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [selectedCategories, setSelectedCategories] = useState([]);


    const toggle = (value, selected, setSelected) => {
        setSelected(prev =>
            prev.includes(value)
                ? prev.filter(v => v !== value)
                : [...prev, value]
        );
    };

    const getUniqueNormalized = (key) =>
        [...new Set(shows.map(item => item[key]?.toLowerCase()).filter(Boolean))];

    const availableLanguages = getUniqueNormalized('language');
    const availableGenres = getUniqueNormalized('genre');
    const availableCategories = getUniqueNormalized('category');

    const filteredShows = shows.filter(show =>
        (selectedLanguages.length === 0 || selectedLanguages.includes(show.language?.toLowerCase())) &&
        (selectedGenres.length === 0 || selectedGenres.includes(show.genre?.toLowerCase())) &&
        (selectedCategories.length === 0 || selectedCategories.includes(show.category?.toLowerCase()))
    );
    const completedShows = filteredShows.filter(show => show.status?.toLowerCase() === 'completed');
    const plannedShows = filteredShows.filter(show => show.status?.toLowerCase() === 'planned');

    // tabs
    const [value, setValue] = React.useState(0);

    const handleChangeTab = (event, newValue) => {
        // event.type can be equal to focus with selectionFollowsFocus.

        setValue(newValue);

    };


    const [printFilter, setPrintFilter] = useState("all");

    const handleDownloadPDF = () => {
        let filtered = [];

        if (printFilter === "planned") {
            filtered = shows.filter(item => item.status === "planned");
        } else if (printFilter === "completed") {
            filtered = shows.filter(item => item.status === "completed");
        } else {
            filtered = [...shows];
        }

        const doc = new jsPDF();
        doc.text("Watchlist Summary", 14, 20);

        const tableData = filtered.map(item => [
            item.title,
            item.language,
            item.genre,
            item.status,
            item.status === "completed" ? item.rating : 0
        ]);

        autoTable(doc, {
            head: [["Title", "Language", "Genre", "Status", "Rating"]],
            body: tableData,
            startY: 30
        });

        doc.save(`watchlist-${printFilter}.pdf`);
    };
    return (
        <div>
            <Box sx={{ display: 'flex' }}>
                <CssBaseline />
                <Drawer
                    sx={{
                        width: drawerWidth,
                        flexShrink: 0,
                        '& .MuiDrawer-paper': {
                            width: drawerWidth,
                            boxSizing: 'border-box',
                            bgcolor: '#FFC4C4'
                        },

                    }}
                    variant="permanent"
                    anchor="left"
                >
                    <Toolbar />
                    <Divider />
                    <Box sx={{ mt: 2 }}>
                        {/* Filter Heading */}
                        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 , ml:2, gap:2}}>
                            <IoFilterSharp sx={{ mr: 1 }} />
                            <Typography variant="h6">Filter</Typography>
                        </Box>


                        {/* Language Filter */}
                        <Accordion sx={{bgcolor :'#FFC4C4'}}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                <Typography>Language</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <FormGroup>
                                    {availableLanguages.map(lang => (
                                        <FormControlLabel
                                            key={lang}
                                            control={
                                                <Checkbox
                                                    checked={selectedLanguages.includes(lang)}
                                                    onChange={() => toggle(lang, selectedLanguages, setSelectedLanguages)}
                                                />
                                            }
                                            label={lang.charAt(0).toUpperCase() + lang.slice(1)}
                                        />
                                    ))}
                                </FormGroup>
                            </AccordionDetails>
                        </Accordion>

                        <Divider />
                        {/* Genre Filter */}
                        <Accordion sx={{bgcolor :'#FFC4C4'}}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                <Typography>Genre</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <FormGroup>
                                    {availableGenres.map(genre => (
                                        <FormControlLabel
                                            key={genre}
                                            control={
                                                <Checkbox
                                                    checked={selectedGenres.includes(genre)}
                                                    onChange={() => toggle(genre, selectedGenres, setSelectedGenres)}
                                                />
                                            }
                                            label={genre.charAt(0).toUpperCase() + genre.slice(1)}
                                        />
                                    ))}
                                </FormGroup>
                            </AccordionDetails>
                        </Accordion>

                        <Divider />
                        {/* Category Filter */}
                        <Accordion sx={{bgcolor :'#FFC4C4'}}>
                            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                                <Typography>Category</Typography>
                            </AccordionSummary>
                            <AccordionDetails>
                                <FormGroup>
                                    {availableCategories.map(cat => (
                                        <FormControlLabel
                                            key={cat}
                                            control={
                                                <Checkbox
                                                    checked={selectedCategories.includes(cat)}
                                                    onChange={() => toggle(cat, selectedCategories, setSelectedCategories)}
                                                />
                                            }
                                            label={cat.charAt(0).toUpperCase() + cat.slice(1)}
                                        />
                                    ))}
                                </FormGroup>
                            </AccordionDetails>
                        </Accordion>

                    </Box>

                </Drawer>
                <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.default', p: 3 }}>
                    <AppBar
                        position="static"
                        sx={{ width: '100%', height: 60, marginTop: 5, bgcolor: '#89324fff' }}
                    >
                        <Toolbar>
                            <Tabs
                                value={value}
                                onChange={handleChangeTab}
                                aria-label="nav tabs example"
                                role="navigation"
                                textColor="#FCF5EE"
                                TabIndicatorProps={{
                                    style: {
                                        backgroundColor: '#FCF5EE', // custom underline color
                                    },
                                }}

                            >
                                <Tab label="My Screen Shelf" value={0} />
                                <Tab label="Watched Shelf" value={1} />
                                <Tab label="Queued Shelf" value={2} />
                                <Tooltip title="Recommendation"><Tab label="Curated Shelf" value={3} /></Tooltip>



                            </Tabs>
                            <Box sx={{ display: 'flex', alignItems: 'center', ml: 'auto' }}>
                                <FormControl sx={{ m: 1, minWidth: 120 }} size='small' >
                                    <InputLabel id="print-list-label" sx={{ color: '#FCF5EE' }}>Print</InputLabel>
                                    <Select
                                        labelId="print-list-label"
                                        id='select-print-list'
                                        value={printFilter}
                                        label="Print"
                                        onChange={(e) => setPrintFilter(e.target.value)}
                                        sx={{
                                            color: '#FCF5EE', '& .MuiSvgIcon-root': {
                                                color: '#FCF5EE', '& .MuiOutlinedInput-notchedOutline': {
                                                    borderColor: '#FCF5EE', 
                                                }

                                            }
                                        }}
                                    >
                                        <MenuItem value="all">All List</MenuItem>
                                        <MenuItem value="planned">Planned</MenuItem>
                                        <MenuItem value="completed">Completed</MenuItem>
                                    </Select>
                                </FormControl>


                                <Button  onClick={handleDownloadPDF} sx={{color:'#FCF5EE','&:hover' :{border :"2px solid #FCF5EE"} }}>
                                    <IoIosPrint size={'25'} />
                                </Button>
                            </Box>
                        </Toolbar>
                    </AppBar>

                    <Box sx={{ p: 3 }}>
                        {value === 0 && <AllList shows={filteredShows}
                            setShows={setShows}
                        />}
                        {value === 1 && <Completed shows={completedShows} setShows={setShows} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}
                        {value === 2 && <Planned shows={plannedShows} setShows={setShows} searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}
                        {value === 3 && <Recommands searchTerm={searchTerm} setSearchTerm={setSearchTerm} />}

                        {/* your content */}
                    </Box>

                </Box>



            </Box>




        </div>
    )
}

export default Dashboard