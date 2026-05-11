import React from 'react'
import { Buttonclick } from '@/components/Buttonclick';
import { Cards } from '@/components/Card';
import { InputField } from '@/components/InputField';
import Navbar from '@/components/Navbar';

const index = () => {
  return (
    <>
    <Navbar props={{'background':"white"}}/>
    <div className='flex items-center w-full justify-center pt-80' style={{backgroundColor:'black'}}>
        {/* <div> */}
            <InputField/>
            <Buttonclick description="Add Note"/>
        {/* </div> */}
    </div>
    <div className='flex w-full justify-center pt-10'>
        <Cards/>
    </div>
    </>
  )
}

export default index