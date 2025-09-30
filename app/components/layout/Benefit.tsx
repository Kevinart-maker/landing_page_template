import React from 'react'
import Subheading from '../ui/Subheading'
import Heading from '../ui/Heading'
import { FaStar } from "react-icons/fa";
import Image from 'next/image';
import { BsFillPeopleFill } from "react-icons/bs";
import { RiGlobalFill } from "react-icons/ri";
import { BsStars } from "react-icons/bs";
import { RiUserCommunityFill } from "react-icons/ri";
import BenefitCards from '../ui/BenefitCards';

export default function Benefit() {
  return (
    <article className='mt-[10rem] flex flex-col items-center justify-center gap-6'>
      <div className='flex flex-col gap-4 items-center'>
        <Subheading>
          <FaStar />
          <span>Our Benefits</span>
        </Subheading>
  
        <Heading>Discover CLABED's Benefits</Heading>
        <p>
          Unlock a world of meaningful connections, tailored experiences, and seamless social interaction.
        </p>
      </div>

      <div className='flex flex-col w-full justify-center items-center gap-[2rem]'>

        <div className='overflow-hidden h-[20rem] w-fit'>
          <Image src='/phone.png' alt='benefits_img' width={700} height={700} className='max-w-[50rem] object-contain'/>
        </div>

        <div className='flex flex-wrap gap-4 justify-center items-center w-full'>
          <BenefitCards title='Community Support' description='Join thriving communities around your interests.' icon={<RiUserCommunityFill />} />
          <BenefitCards title='Personalized Experience' description='Tailored content and recommendations just for you.' icon={<BsStars />} />
          <BenefitCards title='Global Reach' description='Connect with people across 50+ countries effortlessly.' icon={<RiGlobalFill />} />
          <BenefitCards title='Authentic Connections' description='Build genuine relationships with like-minded individuals.' icon={<BsFillPeopleFill />} />
        </div>

      </div>
    </article>
  )
}