import { useState } from 'react'
import './App.css'
import frame from "./assets/Frame 35.png"
import com from "./assets/com.png"
import nex from "./assets/nexcent.svg"
import logo from "./assets/Logo (4).svg"
import logo1 from "./assets/Logo (5).svg"
import logo2 from "./assets/Logo (6).svg"
import logo3 from "./assets/Logo (7).svg"
import logo4 from "./assets/Logo (8).svg"
import logo5 from "./assets/Logo (9).svg"
import logo6 from "./assets/Logo (10).svg"

function App() {
  const [count, setCount] = useState(0)

  return (
    <div>
      <header>
        <div className='font-sans'>
          <div className='head-div'>
            <img className='nex-img' src={nex} alt="" />
            <div>
              <ul style={{ display: "flex", gap: "40px", alignItems: "center" }}>
                <li>Home</li>
                <li>Features</li>
                <li>Community</li>
                <li>Blog</li>
                <li>Pricing</li>
                <button style={{ backgroundColor: "#4CAF4F", width: "120px", height: "50px", color: "white", borderRadius: "5px" }}>Register Now</button>
              </ul>
            </div>
          </div>
        </div>
      </header>
      <section className='hero-sct'>
        <div className="font-sans">
          <div className='hero-div'>
            <div> <h1 className='hero-h1'>Lessons and insights</h1><span className='span'>from 8 years</span>
              <p className='hero-p'>Where to grow your business as a photographer: site or social media?</p>
              <button className='hero-btn'>Register</button>
            </div>
            <img className='hero-img' src={com} alt="" />
          </div>
        </div>
      </section>
      <section className="text-center py-12">
        <h2 className="text-lg font-semibold text-gray-700">Our Clients</h2>
        <p className="text-gray-500 mt-2">
          We have been working with some Fortune 500+ clients
        </p>
        <div className='big-div' >
          <img className='img' src={logo} alt="" />
          <img className='img' src={logo1} alt="" />
          <img className='img' src={logo2} alt="" />
          <img className='img' src={logo3} alt="" />
          <img className='img' src={logo4} alt="" />
          <img className='img' src={logo5} alt="" />
          <img className='img' src={logo6} alt="" />
        </div>
      </section>


      <section className="py-16 bg-gray-50 text-center">
        <h2 className="text-2xl font-bold text-gray-800">
          Manage your entire community <br /> in a single system
        </h2>
        <div className="grid md:grid-cols-3 gap-8 mt-10 px-8 md:px-20">
          <div className="shadow-md rounded-lg p-6 bg-white">
            <div className="text-green-600 text-4xl mb-4">👥</div>
            <h3 className="font-semibold text-lg mb-2">Membership Organisations</h3>
            <p className="text-gray-500 text-sm">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>


          <div className="shadow-md rounded-lg p-6 bg-white">
            <div className="text-green-600 text-4xl mb-4">🏛️</div>
            <h3 className="font-semibold text-lg mb-2">National Associations</h3>
            <p className="text-gray-500 text-sm">
              Our membership management software provides full automation of
              reporting, renewals and payments
            </p>
          </div>


          <div className="shadow-md rounded-lg p-6 bg-white">
            <div className="text-green-600 text-4xl mb-4">🎯</div>
            <h3 className="font-semibold text-lg mb-2">Clubs And Groups</h3>
            <p className="text-gray-500 text-sm">
              Our membership management software provides full automation of
              membership renewals and payments
            </p>
          </div>
        </div>
      </section>


      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 px-12 py-16 items-center">
        <div className="flex justify-center">
          <img src={frame} alt="" className='w-72' />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            The unseen of spending three years at Pixelgrade
          </h2>
          <p className="mt-4 text-gray-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae quasi aut blanditiis iusto fuga aliquam exercitationem beatae commodi minima ducimus ipsa accusantium rerum excepturi, ratione, at delectus, unde corrupti
          </p>
          <button className="mt-6 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded">
            Learn More
          </button>
        </div>
      </section>
    </div>
  )
}

export default App
