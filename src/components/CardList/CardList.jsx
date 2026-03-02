import { card, cardsData } from '../../data.js'
import Card from '../Card/Card';
import './CardList.css';

function CardList() {
  return (
    <div className='CardList'>
      <div className='CardList-oneCard'>
        <Card
          title={card.title}
          desc={card.description}
          src={card.image}
        />
      </div>
      <div className='CardList-allCards'>
        {cardsData.map((el) => (
          <Card
            key={el.id}
            title={el.title}
            desc={el.description}
            src={el.image}
          />
        ))}
      </div>
    </div>
  );
}

export default CardList;