import React from 'react'

export default function BenefitCards({ title, description, icon }: { title: string; description: string; icon: React.ReactNode }) {
  return (
    <div className='flex flex-col gap-4 bg-[#09090a] border border-[#474747] rounded-[2rem] p-6'>
        <span className='bg-[#474747] p-2 rounded-[2rem] text-2xl w-fit'>{icon}</span>
        <div>
            <h2 className='text-xl font-semibold'>{title}</h2>
            <p className='text-xs'>{description}</p>
        </div>
    </div>
  )
}