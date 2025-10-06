import React from "react";
import { Box, Stack, Typography, Button } from "@mui/material";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import { FaGithub } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import Tooltip from '@mui/material/Tooltip';

function Home() {
    return (
        <section

            style={{
                backgroundColor: "#0f0f0f",
                color: "white",
                minHeight: "70vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px",
            }}
        >
            <Stack
                direction={{ xs: "column", md: "row" }}
                spacing={6}
                alignItems="center"
                justifyContent="center"
                sx={{ maxWidth: "1200px", width: "100%" }}
            >
                {/* LEFT IMAGE */}
                <Box
                    sx={{
                        flex: 1,
                        display: "flex",

                        alignItems: "center",
                    }}
                >
                    <img
                        src="./public/profilepic.jpg"
                        alt="Portfolio"
                        style={{
                            width: "100%",
                            maxWidth: "500px",
                            borderRadius: "10px",
                            objectFit: "cover"
                           
                        }}
                    />
                </Box>

                {/* RIGHT CONTENT */}
                <Box sx={{ flex: 1 }}>
                    <Typography
                        variant="h3"
                        sx={{ fontWeight: "bold", mb: 1, lineHeight: 1.2 }}
                    >
                        Hi,I'm
                    </Typography>
                    <Typography
                        variant="h3"
                        sx={{ fontWeight: "bold", mb: 3, lineHeight: 1.2 }}
                    >
                        Sivapriya M R
                    </Typography>
                    <Typography
                        variant="body1"
                        sx={{ color: "#ccc", mb: 4, maxWidth: "500px" }}
                    >
                        A detail-oriented and passionate web developer specializing in the MERN stack (MongoDB, Express.js, React, Node.js) with hands-on experience gained through an internship at Luminar, Kakkanad. I strive to build efficient, scalable, and user-friendly web applications as a Full Stack Developer.                    </Typography>

                    <a href="/Resume_Sivapriyamr.pdf" download>
                        <Button
                            variant="contained"
                            sx={{
                                backgroundColor: "#fff",
                                color: "#000",
                                fontWeight: "bold",
                                "&:hover": { backgroundColor: "#ddd" },
                            }}
                        >
                            Download Resume
                        </Button>

                    </a>
                    <Typography

                        sx={{ fontWeight: "bold", mb: 3, mt: 3, lineHeight: 1.2 }}
                    >
                        <Stack
                            direction="row"
                            spacing={3}
                            sx={{

                                color: "#fff",
                                fontWeight: "bold",

                            }}
                        >
                            <Tooltip title="Github"> <a href="https://github.com/SivapriyaRadhakrishnan/"> <FaGithub color="#fff" /></a> </Tooltip>

                            <Tooltip title="LinkedIn">  <a href="https://www.linkedin.com/in/sivapriyamr/"><FaLinkedin color="#fff" /></a></Tooltip>


                        </Stack>
                    </Typography>
                </Box>

            </Stack>
        </section>
    );
}

export default Home;
