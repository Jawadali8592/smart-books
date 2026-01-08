import React from 'react'

const Dots_svg = ({id}) => {
  return (
   <>
   
   <svg
    id={`${id ? id:''}`}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    fill="none"
    viewBox="0 0 24 24"
  >
    <path
      id={`${id}`}
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      d="M12 5.92A.96.96 0 1012 4a.96.96 0 000 1.92zm0 7.04a.96.96 0 100-1.92.96.96 0 000 1.92zM12 20a.96.96 0 100-1.92.96.96 0 000 1.92z"
    ></path>
  </svg>
   </>
  )
}

export default Dots_svg
