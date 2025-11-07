import React from 'react'

const Search = (props) => {
  return (
    <div className='search'>
    <div>
        <img src = "./search.svg" alt="search icon" />
        <input 
            type="text"
            placeholder='Search through thousands of Movies'
            value={props.searchTerm}
            onChange={(e) => props.setSearchTerm(e.target.value)}
        />

    </div>
    </div>
    
  )
}

export default Search
