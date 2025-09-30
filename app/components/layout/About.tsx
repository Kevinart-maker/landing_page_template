'use client';

import Threads from '../ui/Threads'
import { pirulen } from '../ui/fonts'
import CountUp from 'react-countup';
import Heading from '../ui/Heading';

export default function About() {

  return (
    <main className='h-[80vh] md:h-[60vh] flex flex-col items-center justify-center relative'>

        <div className={`${pirulen.className} flex items-center gap-[1.8rem] text-[2rem] font-bold blurry border border-[#474747] px-5 py-1 text-white rounded-[2rem] mb-[3rem]`}>
          CLABED
        </div>

        <div className='flex flex-col gap-[5rem] items-center text-center'>
          <Heading className='md:w-[60%]'>Empowering authentic connections for a vibrant network of dealers.</Heading>

          <div className='flex flex-wrap md:flex-nowrap w-[70%] md:w-full justify-center items-center gap-6 px-4'>
            <div className="flex flex-col gap-2">
              <h1 className='text-[1.8rem] md:text-[3rem] font-semibold leading-tight tracking-tighter'><CountUp end={500} duration={2} />k+</h1>
              <div>Deals and moments closed every month</div>
            </div>
            <div className='bg-[#474747] w-0.5 h-full hidden md:block'/>
            <div className='bg-[#474747] w-full h-0.5 md:hidden'/>
            <div className="flex flex-col gap-2">
              <h1 className='text-[1.8rem] md:text-[3rem] font-semibold leading-tight tracking-tighter'><CountUp end={200} duration={1.5} />k+</h1>
              <div>Communities thriving across diverse interests</div>
            </div>
            <div className='bg-[#474747] w-0.5 h-full hidden md:block'/>
            <div className='bg-[#474747] w-full h-0.5 md:hidden'/>
            <div className="flex flex-col gap-2">
              <h1 className='text-[1.8rem] md:text-[3rem] font-semibold leading-tight tracking-tighter'><CountUp end={50} duration={2} />+</h1>
              <div>Countries where Clabed is growing strong</div>
            </div>
          </div>
        </div>

        <div className='w-full overflow-hidden absolute top-[-6rem] md:top-[-3rem]'>
          <div className='w-full h-[40vh] opacity-[0.6] rotate-[5deg]'>
            <Threads
              amplitude={1}
              distance={0}
              enableMouseInteraction={true}
            />
          </div>
        </div>
        
    </main>
  );
}