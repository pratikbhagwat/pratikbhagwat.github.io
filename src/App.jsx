import React from 'react';
import { ThemeProvider, CssBaseline, AppBar, Toolbar, Typography, Container, Grid, Card, CardMedia, CardContent, CardActions, Button, Box, IconButton, Avatar, Link } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';
import DownloadIcon from '@mui/icons-material/Download';
import theme from './theme';
import { profile, projects } from './data';

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />

      {/* Navbar */}
      <AppBar position="sticky" color="transparent" elevation={0} sx={{ backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(255, 255, 255, 0.1)', backgroundColor: 'rgba(10, 25, 41, 0.7)' }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold', letterSpacing: '0.1em' }}>
            {profile.name.toUpperCase()}
          </Typography>

          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Button color="inherit" href="#projects" sx={{ mr: 1 }}>Projects</Button>
            <IconButton color="inherit" href={profile.social.linkedin} target="_blank" title="LinkedIn"><LinkedInIcon /></IconButton>
            <IconButton color="inherit" href={profile.social.github} target="_blank" title="GitHub"><GitHubIcon /></IconButton>
          </Box>

          <Button
            variant="outlined"
            color="primary"
            href={profile.social.resume}
            download
            startIcon={<DownloadIcon />}
            size="small"
            sx={{ ml: 2 }}
          >
            Resume
          </Button>
        </Toolbar>
      </AppBar>

      {/* Hero Section */}
      <Box sx={{
        minHeight: '90vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        backgroundImage: `linear-gradient(rgba(10, 25, 41, 0.8), rgba(10, 25, 41, 0.95)), url(/images/bg.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        pt: 8,
        pb: 8,
        px: 2
      }}>
        <Avatar
          src={profile.image}
          sx={{ width: 180, height: 180, mb: 4, border: '4px solid #90caf9', boxShadow: '0 0 20px rgba(144, 202, 249, 0.3)' }}
        />
        <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 800 }}>
          {profile.title}
        </Typography>
        <Typography variant="h5" color="text.secondary" sx={{ mb: 6, maxWidth: 700, lineHeight: 1.6 }}>
          {profile.subtitle}
        </Typography>
        <Button variant="contained" size="large" href="#projects" sx={{ px: 4, py: 1.5, fontSize: '1.2rem' }}>
          View Projects
        </Button>
      </Box>

      {/* Projects Section */}
      <Box id="projects" sx={{ py: 10, bgcolor: 'background.default' }}>
        <Container maxWidth="lg">
          <Typography variant="h3" component="h2" gutterBottom sx={{ mb: 8, textAlign: 'center', fontWeight: 700 }}>
            Featured Project
          </Typography>

          {/* Featured Project */}
          {projects.filter(p => p.title === "A Product Recommendation System").map((project, index) => (
            <Card key={'featured-' + index} sx={{
              mb: 8,
              display: 'flex',
              flexDirection: { xs: 'column', md: 'row' },
              overflow: 'hidden',
              borderRadius: 4,
              bgcolor: 'rgba(30, 41, 59, 0.6)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              transition: 'transform 0.3s',
              '&:hover': { transform: 'scale(1.02)' }
            }}>
              <CardMedia
                component="img"
                sx={{ width: { xs: '100%', md: '50%' }, objectFit: 'cover' }}
                image={project.image}
                alt={project.title}
              />
              <Box sx={{ display: 'flex', flexDirection: 'column', p: 4, width: { xs: '100%', md: '50%' } }}>
                <Typography component="h3" variant="h4" gutterBottom sx={{ fontWeight: 700 }}>
                  {project.title}
                </Typography>
                <Typography variant="body1" color="text.secondary" sx={{ mb: 3, flexGrow: 1, fontSize: '1.1rem' }}>
                  A sophisticated system designed to analyze user preferences and suggest relevant products. Built with advanced collaborative filtering algorithms and a robust backend to ensure personalized experiences.
                </Typography>
                <Button
                  variant="contained"
                  size="large"
                  href={project.link}
                  target="_blank"
                  endIcon={<GitHubIcon />}
                  sx={{ alignSelf: 'start', px: 4 }}
                >
                  View Source
                </Button>
              </Box>
            </Card>
          ))}

          <Typography variant="h4" component="h3" gutterBottom sx={{ mb: 6, mt: 4, fontWeight: 700 }}>
            Other Noteworthy Projects
          </Typography>

          <Grid container spacing={4} alignItems="stretch" justifyContent="center">
            {projects.filter(p => p.title !== "A Product Recommendation System").map((project, index) => (
              <Grid key={index} size={{ xs: 12, sm: 6, md: 4 }} sx={{ display: 'flex' }}>
                <Card sx={{
                  width: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  transition: 'all 0.3s ease-in-out',
                  '&:hover': {
                    transform: 'translateY(-10px)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
                    borderColor: 'primary.main'
                  },
                  borderRadius: 4,
                  bgcolor: 'rgba(30, 41, 59, 0.6)',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                }}>
                  <CardMedia
                    component="img"
                    height="200"
                    image={project.image}
                    alt={project.title}
                    sx={{
                      objectFit: 'cover',
                      borderBottom: '1px solid rgba(255,255,255,0.05)'
                    }}
                  />
                  <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 3 }}>
                    <Typography gutterBottom variant="h6" component="h3" sx={{ fontWeight: 700, lineHeight: 1.3, mb: 2 }}>
                      {project.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" sx={{ flexGrow: 1, mb: 3, lineHeight: 1.6 }}>
                      {project.description}
                    </Typography>
                    <Button
                      variant="contained"
                      color="primary"
                      fullWidth
                      href={project.link}
                      target="_blank"
                      endIcon={<GitHubIcon />}
                      sx={{
                        mt: 'auto',
                        borderRadius: 2,
                        textTransform: 'none',
                        py: 1,
                        boxShadow: 'none',
                        '&:hover': { boxShadow: '0 4px 12px rgba(144, 202, 249, 0.4)' }
                      }}
                    >
                      View Source
                    </Button>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* Footer */}
      <Box component="footer" sx={{ py: 8, textAlign: 'center', bgcolor: 'background.paper', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <Container maxWidth="sm">
          <Typography variant="h5" gutterBottom sx={{ fontWeight: 600 }}>
            Get In Touch
          </Typography>
          <Typography variant="body1" color="text.secondary" gutterBottom>
            {profile.location}
          </Typography>

          <Box sx={{ my: 4 }}>
            <Button href={`mailto:${profile.email}`} color="primary" size="large" startIcon={<EmailIcon />} sx={{ mr: 2 }}>
              Email Me
            </Button>
          </Box>

          <Box sx={{ mt: 4, mb: 4 }}>
            <Link href={profile.social.linkedin} target="_blank" color="inherit" sx={{ mx: 2, opacity: 0.7, '&:hover': { opacity: 1 } }}>
              <LinkedInIcon fontSize="large" />
            </Link>
            <Link href={profile.social.github} target="_blank" color="inherit" sx={{ mx: 2, opacity: 0.7, '&:hover': { opacity: 1 } }}>
              <GitHubIcon fontSize="large" />
            </Link>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mt: 8, opacity: 0.5 }}>
            &copy; {new Date().getFullYear()} {profile.name}. Designed & Built with React & MUI.
          </Typography>
        </Container>
      </Box>

    </ThemeProvider>
  );
}

export default App;
