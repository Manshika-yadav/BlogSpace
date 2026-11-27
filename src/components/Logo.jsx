import React from "react"
function Logo({ width = '36px' }) {
  return (
    <div className="flex items-center gap-2">
      
      <span className="text-xl font-bold text-blue-900 tracking-tight">
        BlogSpace
      </span>
    </div>
  )
}

export default Logo