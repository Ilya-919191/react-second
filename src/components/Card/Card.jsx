import { useState } from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';

function CardItem(props) {
  const [showAlert, setShowAlert] = useState(false);

  return (
    <Box sx={{ position: 'relative' }}>
      <Card sx={{ maxWidth: 260, minHeight: 350, borderRadius: 2, border: '2px solid #d5d5d5' }}>
        <CardMedia
          component="img"
          image={props.src}
          alt={props.title}
          sx={{ height: 140, objectFit: 'cover', borderRadius: 1 }}
        />
        <CardContent>
          <Typography variant="body2" sx={{ mb: 5 }}>
            {props.desc}
          </Typography>
          <Button
            variant="contained"
            onClick={() => setShowAlert(true)}
            sx={{ position: "absolute", bottom: 15, borderRadius: 1 }}
          >
            Get title
          </Button>
        </CardContent>
      </Card>

      {showAlert && (
        <Alert
          severity="info"
          onClose={() => setShowAlert(false)}
          sx={{
            position: 'absolute',
            top: -10,
            right: 0,
            mt: 1,
          }}
        >
          Title: {props.title}
        </Alert>
      )}
    </Box>
  );
}

export default CardItem;