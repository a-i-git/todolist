import { Button } from '@heroui/react'
import React from 'react'
import { useState } from 'react'
import { Buttonclick } from './Buttonclick'

const Navbar = ({props}) => {
  const [color, setcolor] = useState('white');
  function changeBgColor(){
    if(color=='white'){
      setcolor('black');
    }
    else{
      setcolor('white');
    }
  }
  return (
    <>
      <div className='flex w-30 flex-row gap-10 pl-10 pt-5'>
        <li>Home</li>
        <li>About</li>
        <li>Contact</li>
        <div className='flex pl-250 flex-row gap-2 justify-items-start'>
          {/* <Buttonclick description="dark/light" /> */}
          <Button onClick={changeBgColor}>Change</Button>
          <Buttonclick description="Select Language"/>
        </div>
      </div>
    </>
  )
}

export default Navbar