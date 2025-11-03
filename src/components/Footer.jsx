/*import React from 'react'

function Footer() {
  return (
    <>
       

    </>
  )
}

export default Footer*/


import React from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import {
  faTruckFast,
  faArrowRight,
  faPhone,
} from '@fortawesome/free-solid-svg-icons'
import {
  faTwitter,
  faInstagram,
  faFacebook,
  faLinkedin,
  faGithub,
} from '@fortawesome/free-brands-svg-icons'

function Footer() {
  return (
    <>
      <footer className="flex justify-between bg-violet-800 text-white px-10 py-10 mt-10  sticky bottom-0 w-full ">
       {/*flex justify-between p-5 text-xl bg-violet-800 text-white font-bold fixed w-full */} 
        <div className="grid md:grid-cols-4 gap-8 text-sm">
          {/* --- Column 1 --- */}
          <div>
            <h2 className="text-xl font-bold mb-3 flex items-center">
              <FontAwesomeIcon icon={faTruckFast} className="mr-2" />
              Daily Cart
            </h2>
            <p className="text-gray-200">
              Designed and built with all the love in the world by the Luminar
              team with the help of our contributors.
            </p>
            <p className="mt-3 text-gray-300">
              Code licensed Luminar, docs CC BY 3.0.<br />
              Currently v5.3.2.
            </p>
          </div>

          {/* --- Column 2 --- */}
          <div>
            <h2 className="text-xl font-bold mb-3">Links</h2>
            <ul>
              <li className="mb-2 hover:underline cursor-pointer">Home Page</li>
              <li className="mb-2 hover:underline cursor-pointer">Wishlist Page</li>
              <li className="mb-2 hover:underline cursor-pointer">Cart Page</li>
            </ul>
          </div>

          {/* --- Column 3 --- */}
          <div>
            <h2 className="text-xl font-bold mb-3">Guides</h2>
            <ul>
              <li className="mb-2 hover:underline cursor-pointer">React</li>
              <li className="mb-2 hover:underline cursor-pointer">React Bootstrap</li>
              <li className="mb-2 hover:underline cursor-pointer">React Router</li>
            </ul>
          </div>

          {/* --- Column 4 --- */}
          <div>
            <h2 className="text-xl font-bold mb-3">Contact Us</h2>
            <div className="flex mb-4">
              <input
                type="email"
                placeholder="Enter your email here"
                className="p-2 rounded-l-md text-black w-full"
              />
              <button className="bg-white text-violet-800 px-3 rounded-r-md">
                <FontAwesomeIcon icon={faArrowRight} />
              </button>
            </div>
            <div className="flex space-x-4 text-lg">
              <FontAwesomeIcon icon={faTwitter} className="hover:text-gray-300 cursor-pointer" />
              <FontAwesomeIcon icon={faInstagram} className="hover:text-gray-300 cursor-pointer" />
              <FontAwesomeIcon icon={faFacebook} className="hover:text-gray-300 cursor-pointer" />
              <FontAwesomeIcon icon={faLinkedin} className="hover:text-gray-300 cursor-pointer" />
              <FontAwesomeIcon icon={faGithub} className="hover:text-gray-300 cursor-pointer" />
              <FontAwesomeIcon icon={faPhone} className="hover:text-gray-300 cursor-pointer" />
            </div>
          </div>
        </div>

        <div className="text-center mt-8 text-gray-200 text-sm">
          Copyright © May 2025 Batch, <span className="font-bold">Daily Cart</span>. Built with React Redux.
        </div>
      </footer>
    </>
  )
}

export default Footer
