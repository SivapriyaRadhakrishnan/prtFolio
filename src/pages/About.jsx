import React from "react";
import { Box, colors, Divider, Typography } from "@mui/material";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNodeJs } from "react-icons/fa";

const skills = [
  { title: "HTML", icon: <FaHtml5 size={40} color="#E34C26" /> },
  { title: "CSS", icon: <FaCss3Alt size={40} color="#264DE4" /> },
  { title: "JavaScript", icon: <FaJs size={40} color="#F0DB4F" /> },
  { title: "React", icon: <FaReact size={40} color="#61DBFB" /> },
  { title: "MERN", icon: <FaNodeJs size={40} color="#68A063" /> },
];
const education = [
    {
      degree: "Master of Computer Application",
      institute: "Federal Institute of Science And Technology",
    },
    {
      degree: "B.Sc. Mathematics",
      institute: "MES College Marampally",
    },
  ];


function SkillsSection() {
  
    return (
        
    <Box sx={{ padding: 4,background: "#0f0f0f", minHeight: "70vh" }}>
      {/* Skills Section */}
       <Typography variant="h4" mb={3} textAlign="center" sx={{ color: "#ffffff" }}>
        Skills
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: 3,
          marginBottom: 6,
        }}
      >
        {skills.map((skill, index) => (
          <Box
            key={index}
            sx={{
              width: 120,
              height: 120,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: "#f5f5f5",
              borderRadius: 3,
              boxShadow: 3,
              transition: "transform 0.3s",
              "&:hover": {
                transform: "scale(1.1)",
                backgroundColor: "#e0e0e0",
              },
            }}
          >
            {skill.icon}
            <Typography mt={1} variant="subtitle1">
              {skill.title}
            </Typography>
          </Box>
        ))}
      </Box>

      {/* Education Section */}
      <Typography variant="h4" mb={3} textAlign="center" sx={{ color: "#ffffff" }}>
        Education
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2,
          alignItems: "center",
        }}
      >
        {education.map((edu, index) => (
          <Box
            key={index}
            sx={{
              width: "80%",
              maxWidth: "600px",
              padding: 2,
              backgroundColor: "#f5f5f5",
              borderRadius: 2,
              boxShadow: 3,
              textAlign: "center",
            }}
          >
            <Typography variant="h6" fontWeight="bold">
              {edu.degree}
            </Typography>
            <Typography variant="subtitle1">{edu.institute}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
    
  );
}

export default SkillsSection;
