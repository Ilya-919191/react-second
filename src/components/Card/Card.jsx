import { useState } from 'react';
import './Card.css';

function Card(props) {
  const [showAlert, setShowAlert] = useState(false);
  // useState треба для зберігання стану показу alert і рендерингу у випакду оновлення

  // По хорошому тут можно було б реалізувати context де вже можно краще керувати alerts
  // та не буде настакування їх як зараз. Або просто прибрати оту одну картку
  // і цей функціонал перенести у CardList.jsx, але так також, наче, норм

  return (
    <>
      <nav className='Card Card-border-style'>
        <img
          className='Card-img'
          src={props.src}
          alt={props.title}
        />
        <p
          className='Card-desc'
        >{props.desc}</p>
        <button
          className='Card-titleBtn Card-border-style'
          onClick={() => setShowAlert(true)}
        >
          Get title
        </button>
      </nav>
      {showAlert && (
        <div className='Card-alert Card-border-style'>
          Title: {props.title}
          <button
            className='Card-alert-ok'
            onClick={() => setShowAlert(false)}
          >
            Ok
          </button>
        </div>
      )}
    </>
  );
}

export default Card;