import React from 'react'

const Video = () => {
  return (
    <div className='h-full w-full'>
      <video autoPlay loop muted className="h-full object-cover w-full" src="public\Video.mp4"></video>
    </div>
  )
}

export default Video
