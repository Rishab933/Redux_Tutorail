import React from 'react'
import useFetch from './components/useFetch'

const App = () => {
  const { data, loading, error } = useFetch('https://jsonplaceholder.typicode.com/todos/1');

  return (
    <div style={{ padding: '20px' }}>
      <h1>Data Fetching</h1>
      <hr />

      {/* 1. Handle Loading State */}
      {loading && <p>Loading...</p>}

      {/* 2. Handle Error State */}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      {/* 3. Handle Data Success State */}
      {data && (
        <div>
          <h3>Success!</h3>
          <pre>{JSON.stringify(data, null, 2)}</pre>
        </div>
      )}
    </div>
  )
}

export default App