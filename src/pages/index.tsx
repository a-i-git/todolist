import React from 'react'
import { Buttons } from '@/components/Button';
import { Cards } from '@/components/Card';
import { InputField } from '@/components/InputField';

const index = () => {
  return (
    <>
    <div className='flex items-center w-full justify-center pt-80'>
        {/* <div> */}
            <InputField/>
            <Buttons/>
        {/* </div> */}
    </div>
    <div className='flex w-full justify-center pt-10'>
        <Cards/>
    </div>
    </>
  )
}

export default index