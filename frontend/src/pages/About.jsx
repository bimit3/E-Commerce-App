import React from 'react'
import Title from '../components/Title'
import { assets } from '../assets/assets'
import NewsLetterBox from '../components/NewsLetterBox'

const About = () => {
  return (
    <div>

      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'About'} text2={'Us'} />
      </div>

      <div className="my-10 flex flex-col md:flex-row gap-16">
        <img className='w-full md:max-w-[450px]' src={assets.about_img} alt="" />
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Minima et dolor tenetur ex ad, quis animi nesciunt praesentium repellat itaque delectus cumque mollitia quisquam at eius laborum inventore enim molestias?</p>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Iusto quibusdam ut enim, id rerum dolor? Perspiciatis eveniet numquam obcaecati vel perferendis doloremque pariatur ipsam dolore rerum veritatis ea, dicta neque.</p>
          <b className='text-gray-800'>Our Mission</b>
          <p className="">Lorem ipsum dolor sit amet consectetur adipisicing elit. Rem velit sequi ex nulla officia dolor ad est. Corrupti placeat commodi, id maiores illum molestiae, sed aliquid, iusto assumenda ratione et?</p>
        </div>
      </div>

      <div className="text-xl py-4">
        <Title text1={'WHY'} text2={'CHOOSE US'} />
      </div>

      <div className="flex flex-col md:flex-row text-sm mb-20">
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Quality Assurance:</b>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic fugit nemo sequi! Consequuntur commodi voluptatum dolorem repellendus, esse deleniti quas asperiores vero laboriosam, veniam sapiente quia repudiandae sunt voluptas harum?</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Convenience:</b>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic fugit nemo sequi! Consequuntur commodi voluptatum dolorem repellendus, esse deleniti quas asperiores vero laboriosam, veniam sapiente quia repudiandae sunt voluptas harum?</p>
        </div>
        <div className="border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5">
          <b>Exceptional Customer Service:</b>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic fugit nemo sequi! Consequuntur commodi voluptatum dolorem repellendus, esse deleniti quas asperiores vero laboriosam, veniam sapiente quia repudiandae sunt voluptas harum?</p>
        </div>
      </div>

    <NewsLetterBox />
      
    </div>
  )
}

export default About
