import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
const countryAndCapitalsList = [
  {
    id: 'NEW DELHI',
    capitalDisplayText: 'New Delhi',
    country: 'India',
  }, {
    id: 'LONDON',
    capitalDisplayText: 'London',
    country: 'United Kingdom',
  },
  {
    id: 'PARIS',
    capitalDisplayText: 'Paris',
    country: 'France',
  },
  {
    id: 'KATHMANDU',
    capitalDisplayText: 'Kathmandu',
    country: 'Nepal',
  },
  {
    id: 'HELSINKI',
    capitalDisplayText: 'Helsinki',
    country: 'Finland',
  },
]

function App() {
  const [country, setCountry] = useState()
  const [value, setValue] = useState(countryAndCapitalsList[0]?.id)

  function handleSelectOption(event) {
    setValue(event.target.value)
  }



  const CountryArray = countryAndCapitalsList.filter((eachListItem) => {

    return (
      eachListItem.id === value?.toUpperCase()
    )
  })
  console.log(CountryArray);

  return (
    <div className="App">

      <div className='white-container'>
        <h1>Countries And Capitals</h1>
        <div className='input-Text-Container'>
          <select onChange={handleSelectOption}>
            {countryAndCapitalsList.map((eachOption) => {
              return (
                <option key={eachOption.id}>{eachOption.capitalDisplayText}</option>
              )
            })}

          </select>
          <h1 className='capital-Text'>Is Capital Of Which Country</h1>
        </div>
        <h1>{CountryArray[0]?.country}</h1>
      </div>

    </div>
  );
}

export default App;
