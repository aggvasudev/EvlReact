import React, { useState, useEffect } from 'react';
import Select from 'react-select';

function DropdownWithFilter() {
  const [tasks, setTasks] = useState([]);
  const [options, setOptions] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    // Fetch data from the API
    fetch('http://125.20.102.86:8086getfamilyDetailsById')
      .then(response => response.json())
      .then(data => {
        setTasks(data);
        const taskOptions = data.map(task => ({
          value: task.id,
          label: task.title
        }));
        setOptions(taskOptions);
      })
      .catch(error => console.error('Error fetching data:', error));
  }, []);

  const handleSearch = (inputValue) => {
    setSearchTerm(inputValue);
    const filteredOptions = tasks.filter(task =>
      task.title.toLowerCase().startsWith(inputValue.toLowerCase())
    ).map(task => ({
      value: task.id,
      label: task.title
    }));
    setOptions(filteredOptions);
  };

  return (
    <div>
      <Select
        options={options}
        onInputChange={handleSearch}
        placeholder="Search..."
        isClearable
      />
    </div>
  );
}

export default DropdownWithFilter;
