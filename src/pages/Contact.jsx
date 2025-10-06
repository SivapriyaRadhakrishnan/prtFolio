

import React from "react";
import { Box, Typography, TextField, Button, Stack, IconButton } from "@mui/material";
import { FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <Box sx={{ padding: 4, backgroundColor: "#111", color: "white", minHeight: "70vh" }}>
      <Typography variant="h4" mb={4} textAlign="center">
        Contact Me
      </Typography>

      <Box
        component="form"
        sx={{
          display: "flex",
          flexDirection: "column",
          maxWidth: "500px",
          margin: "0 auto",
          gap: 2,
        }}
      >
        <TextField
          label="Name"
          variant="outlined"
          fullWidth
          sx={{ backgroundColor: "#222", input: { color: "white" }, label: { color: "white" } }}
        />
        <TextField
          label="Email"
          variant="outlined"
          fullWidth
          sx={{ backgroundColor: "#222", input: { color: "white" }, label: { color: "white" } }}
        />
        <TextField
          label="Message"
          variant="outlined"
          fullWidth
          multiline
          rows={4}
          sx={{ backgroundColor: "#222", input: { color: "white" }, label: { color: "white" } }}
        />
        <Button
          variant="contained"
          sx={{ backgroundColor: "white", color: "#222",  fontWeight: "bold" }}
          type="submit"
        >
          Send Message
        </Button>
      </Box>
      

    
    </Box>
  );
}
 export default Contact
