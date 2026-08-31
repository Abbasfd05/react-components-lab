
import './App.css'
import WeatherForecast from './components/WeatherForecast/WeatherForecast.jsx'
import './components/WeatherForecast/WeatherForecast.css'

function App() { //easy
  
const weatherForecasts = [
  {
    day: 'Mon',
    img: 'https://cdn-icons-png.flaticon.com/512/10480/10480648.png',
    imgAlt: 'sun icon',
    conditions: 'sunny',
    time: 'Morning',
  },
  {
    day: 'Tue',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTYsUzpMlXlU4W5QkOvDPes8J7iYw2sqlp3_HUb7XNdiQ&s=10',
    imgAlt: 'moon icon',
    conditions: 'clear',
    time: 'Night',
  },
  {
    day: 'Wed',
    img: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVxf42MZCeU7WGPGnvYYtMUJ5ZDRd6oreN7H6ACqEeVq2koB7AaSKQauY&s=10',
    imgAlt: 'clouds with lightning icon',
    conditions: 'stormy',
    time: 'All Day',
  },
  {
    day: 'Thu',
    img: 'https://legacy.freerangestock.com/sample/139659/SkyCloudsNew013.jpg',
    imgAlt: 'sun overcast by clouds icon',
    conditions: 'overcast',
    time: 'Evening',
  },
  {
    day: 'Fri',
    img: 'https://i.redd.it/0kn5hlfjgpx51.jpg',
    imgAlt: 'moon overcast by clouds icon',
    conditions: 'cloudy',
    time: 'Night',
  },
];
  return (
     <>
     <h1>Local Weather</h1>
      <section>
        {weatherForecasts.map((forecast) => (
          <WeatherForecast
            key={forecast.day}
            day={forecast.day}
            img={forecast.img}
            imgAlt={forecast.imgAlt}
            conditions={forecast.conditions}
            time={forecast.time}
          />
        ))}
      </section>
  </>
  )
}

export default App
