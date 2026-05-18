import React, { useState } from 'react';
import './index.css';

const App = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [country, setCountry] = useState('');
  const [bio, setBio] = useState('');
  const [volume, setVolume] = useState(0);
  const [agree, setAgree] = useState(false);
  const [hobbies, setHobbies] = useState([]);
  const handleNameChange = (e) => {
    const inputName = e.target.value;
    setName(inputName);
  };
  const handleRadioGenderBTns = (e) => {
    setGender(e.target.value);
  };
  const handlHobbyCheckbox = (e) => {
    const value = e.target.value;
    const checked = e.target.checked;

    if (checked === true) {
      setHobbies([...hobbies, value]);
    } else {
      setHobbies(hobbies.filter((hobby) => hobby !== value));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = {
      name,
      email,
      age,
      gender,
      country,
      bio,
      volume,
      agree,
      hobbies,
    };
    console.log(data);
    alert('Form Sumitted');
  };
  return (
    <div className="container">
      <h2>React beginner form</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name :</label>
          <input type="text" value={name} onChange={handleNameChange} />
        </div>
        <div className="form-group">
          <label>Email :</label>
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Password :</label>
          <input
            type="text"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Age :</label>
          <input
            type="number"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>Gender :</label>
          <label>
            <input
              type="radio"
              value="Male"
              name="gender"
              onChange={handleRadioGenderBTns}
            />
            Male
          </label>
          <label>
            <input
              type="radio"
              value="Female"
              name="gender"
              onChange={handleRadioGenderBTns}
            />
            Female
          </label>
          <label>
            <input
              type="radio"
              value="Others"
              name="gender"
              onChange={handleRadioGenderBTns}
            />
            Others
          </label>
        </div>
        <div className="form-group">
          <label>Country :</label>
          <select value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="">Select Country</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
          </select>
        </div>
        <div className="form-group">
          <label>Bio :</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          ></textarea>
        </div>
        <div className="form-group">
          <label>Volume :</label>
          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(e) => setVolume(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            I agree to all the terms and conditions
          </label>
        </div>
        <div className="form-group">
          <label>Hobbies</label>
          {[
            'Coding',
            'Reading',
            'Gaming',
            'Chess',
            'Cricket',
            'Volleyball',
          ].map((hobby) => (
            <label key={hobby}>
              <input
                type="checkbox"
                onChange={handlHobbyCheckbox}
                checked={hobbies.includes(hobby)}
                value={hobby}
              />
              {hobby}
            </label>
          ))}
        </div>
        <button type="submit" className="btn">
          Submit the data
        </button>
      </form>
    </div>
  );
};

export default App;
