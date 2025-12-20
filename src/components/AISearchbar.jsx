import React from 'react'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import './AISearchbar.css'
const AISearchbar = () => {
  return (
    <div className='searchbar'>
        <div className='ai-icon'>
            <AutoAwesomeOutlinedIcon fontSize='small'/>
        </div>
        <input type='text' placeholder='Describe the kind of movie you want to watch' className='search-input'></input>

        <button className='generate'>Generate</button>
    </div>
  )
}

export default AISearchbar