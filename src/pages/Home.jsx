import React from 'react'
import './Home.css'
import AutoAwesomeOutlinedIcon from '@mui/icons-material/AutoAwesomeOutlined';
import AISearchbar from '../components/AISearchbar';

const Home = () => {
  return (
    <>
    <div className='home-div'>
    <div className='ai-block'>
        <div className='ai-discovery'>
            <AutoAwesomeOutlinedIcon fontSize='small'/>
            AI-POWERED DISCOVERY
        </div>
        <div className='ai-header'>What are we watching today?</div>
        <div className='ai-description'>Tell our AI exactly what you're in the mood for, or use filters below to browse.</div>
        <div className='ai-searchbar'>
            <AISearchbar/>
        </div>

    </div>
    </div>
    </>
  )
}

export default Home