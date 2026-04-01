import logo from './logo.svg';
import CardList from './components/CardList/CardList';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';

function App() {
  return (
    <Box>
      <AppBar position="static">
        <Toolbar>
          <img src={logo} alt="logo" style={{ height: 60 }} />
        </Toolbar>
      </AppBar>
      <Box component="main" sx={{ padding: 4 }}>
        <CardList />
      </Box>
    </Box>
  );
}

export default App;