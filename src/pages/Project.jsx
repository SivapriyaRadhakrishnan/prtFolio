import React from "react";
import { Box, Typography, Button, Card, CardMedia, CardContent, CardActions } from "@mui/material";

const projects = [
  {
    title: "To-Do List App",
    image: "./public/todo.png",
    link: "https://sivapriyaradhakrishnan.github.io/ToDoList/",
    description: "A web app to manage daily tasks with add, edit, and delete functionality."
  },
  {
    title: "Banking Application",
    image: "./public/bank.png",
    link: " https://sivapriyaradhakrishnan.github.io/BankingSystem/",
    description:  "Simulates a banking system with login, deposit, withdrawal, and transaction tracking."
  },
  {
    title: "Travel Diary",
    image: "./public/travel.png",
    link: "https://sivapriyaradhakrishnan.github.io/Travel-Blog/",
     description: "A personal travel diary app to log trips, photos, and experiences.",
  },
];

function Project() {
  return (
     <Box sx={{ padding: 4,background:"#0f0f0f",minHeight: "70vh"  }}>
      <Typography variant="h4" mb={4} textAlign="center" sx={{ color: "white" ,mt:5}}>
        Projects
      </Typography>

      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 10,
          mt:10
        }}
      >
        {projects.map((project, index) => (
          <Card
            key={index}
            sx={{
              width: 400,
              height:400,
              backgroundColor: "#1e1e1e",
              color: "white",
              boxShadow: 3,
              borderRadius: 2,
              transition: "transform 0.3s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          >
            <CardMedia
              component="img"
              height="180"
              image={project.image}
              alt={project.title}
            />
            <CardContent>
              <Typography variant="h6">{project.title}</Typography>
              <Typography variant="body2" mt={1} color="#ccc">
                {project.description}
              </Typography>
            </CardContent>
            <CardActions>
              <Button
                size="small"
                variant="contained"
                sx={{ backgroundColor: "#ffffff", color: "#000" }}
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
              >
                View Project
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  )
}

export default Project