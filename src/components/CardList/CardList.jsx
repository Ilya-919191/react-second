import { card, cardsData } from '../../data.js';
import CardItem from '../Card/Card';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';

function CardList() {
  return (
    <Box sx={{ flexGrow: 2 }}>
      <Grid container spacing={4} justifyContent="center">
        <Grid item>
          <CardItem
            title={card.title}
            desc={card.description}
            src={card.image}
          />
        </Grid>

        {cardsData.map((el) => (
          <Grid key={el.id} item>
            <CardItem
              title={el.title}
              desc={el.description}
              src={el.image}
            />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default CardList;