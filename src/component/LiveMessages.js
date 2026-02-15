import React from 'react'

const LiveMessages = ({name,message}) => {
  return (
   <div className="flex items-start gap-2 shadow-sm p-1">
  <img
    alt="user"
    src="https://th.bing.com/th/id/OIP.Crq9sn3Qu3HyHwPJi2zW8QHaHa?w=179&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"
    className="w-7 h-7 shrink-0"
  />

  <div className="flex flex-wrap gap-x-1">
    <span className="font-bold whitespace-nowrap">
      {name}
    </span>

    <span className="whitespace-normal break-words">
      {message}
    </span>
  </div>
</div>

  )
}

export default LiveMessages