import styles from './App.module.css'
import Alert from './components/Alert/Alert'
import Form from './components/Form/Form'
import Spinner from './components/Spinner/Spinner'
import WeatherDetail from './components/WeatherDetail/WeatherDetail'
import useWeather from './hooks/useWeather'

function App() {
    const { weather, loading, notFound, fetchWeather, hasWeatherData } = useWeather()
  return (
    <>
      <p className={styles.infoproyect}>
          Proyecto en React + TS + Tailwind <br />
          Consumo de API<br />
          Gestión de Variables de Entorno<br />
          TS Validation<br />
          Custom React Hook<br />
        </p>
      <h1 className={styles.title}>Buscador de Clima</h1>
      
      <div className={styles.container}>
        <Form
          fetchWeather={fetchWeather}
        />
        { loading && <Spinner />}
        {hasWeatherData && <WeatherDetail weather={weather} /> }
        {notFound && <Alert>Ciudad no encontrada</Alert> }
      </div>
    </>
  )
}

export default App
