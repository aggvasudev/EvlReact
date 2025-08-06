import ReactFlipCard from 'reactjs-flip-card'
import image1 from '../assets/Images/purpose/registration_image1.jpeg'
import image2 from '../assets/Images/purpose/registration_image2.jpeg'
import image3 from '../assets/Images/purpose/registration_image3.jpeg'
import image4 from '../assets/Images/purpose/registration_image4.jpeg'
import image5 from '../assets/Images/purpose/registration_image5.jpeg'
import backgroundImage from '../assets/Logos/election.png'

function ImageSelector() {

  // const styles = {
  //     card: {background: 'white', color: 'white', borderRadius: 10, width: 'unset'},
  // }

  return (
    <div className='grid auto-cols-min grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5 lg:mx-16 mt-5 mx-4 justify-center'>
      <ReactFlipCard
        containerStyle={{ width: 'fit-content', height: 'max-content', maxWidth: '250px', margin: 'auto' }}
        frontComponent={
          <div
            className='h-full shadow-lg sm:p-4 px-10 pt-3 border-2 border-gray-500 rounded-md flex flex-col bg-cover bg-center bg-no-repeat relative bg-p'
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            {/* Semi-transparent overlay */}
            <div className="absolute inset-0 bg-white bg-opacity-90 rounded-md"></div>

            {/* Content */}
            <div className="relative z-10">
              <p className='uppercase font-bold text-lg text-center mb-3 leading-5'>Domicile Certificate</p>
              <p className='sm:text-center sm:text-xl overflow-hidden overflow-ellipsis leading-4 sm:leading-6 text-sm text-justify'>
                With the<span className='text-[#ff671f] font-medium'>  SAROVER (Self Attested Report Of Vintage Electoral Roll)</span>, obtaining your domicile certificate becomes seamless, as it serves as a valid proof of residency during the application process.
              </p>
            </div>
          </div>
        }
        backComponent={
          <div>
            <img className="rounded-lg sm:m-h-64 md:h-64 lg:h-full w-full" src={image1} alt="" />
          </div>
        }
      />

      <ReactFlipCard
        containerStyle={{ width: 'fit-content', height: 'max-content', maxWidth: '250px', margin: 'auto' }}
        frontComponent={
          <div
            className='h-full shadow-lg sm:p-4 px-2 pt-3 border-2 border-gray-500 rounded-md flex flex-col bg-cover bg-center bg-no-repeat relative'
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-white bg-opacity-90 rounded-md"></div>
            <div className="relative z-10">
              <p className='uppercase font-bold text-lg text-center mb-3 leading-5'>Property Registration</p>
              <p className='sm:text-center sm:text-xl overflow-hidden overflow-ellipsis leading-4 sm:leading-6 text-sm text-justify'>
                The <span className='text-[#ff671f] font-medium'>SAROVER (Self Attested Report Of Vintage Electoral Roll)</span> facilitates property registration by providing a verified address, simplifying the documentation required for the process.
              </p>
            </div>
          </div>
        }
        backComponent={
          <div>
            <img className="rounded-lg sm:m-h-64 md:h-64 lg:h-full w-full" src={image2} alt="" />
          </div>
        }
      />

      <ReactFlipCard
        containerStyle={{ width: 'fit-content', height: 'max-content', maxWidth: '250px', margin: 'auto' }}
        frontComponent={
          <div
            className='h-full shadow-lg sm:p-4 px-2 pt-3 border-2 border-gray-500 rounded-md flex flex-col bg-cover bg-center bg-no-repeat relative'
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-white bg-opacity-90 rounded-md"></div>
            <div className="relative z-10">
              <p className='uppercase font-bold text-lg text-center mb-3 leading-5'>Date of birth certificate</p>
              <p className='sm:text-center sm:text-xl overflow-hidden overflow-ellipsis leading-4 sm:leading-6 text-sm text-justify'>
                Using the <span className='text-[#ff671f] font-medium'>SAROVER (Self Attested Report Of Vintage Electoral Roll)</span>, you can easily obtain your date of birth certificate, as it contains verified personal information, including your date of birth, verified by official records.
              </p>
            </div>
          </div>
        }
        backComponent={
          <div>
            <img className="rounded-lg sm:m-h-64 md:h-64 lg:h-full w-full" src={image3} alt="" />
          </div>
        }
      />

      <ReactFlipCard
        containerStyle={{ width: 'fit-content', height: 'max-content', maxWidth: '250px', margin: 'auto' }}
        frontComponent={
          <div
            className='h-full shadow-lg sm:p-4 px-2 pt-3 border-2 border-gray-500 rounded-md flex flex-col bg-cover bg-center bg-no-repeat relative'
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-white bg-opacity-90 rounded-md"></div>
            <div className="relative z-10">
              <p className='uppercase font-bold text-lg text-center mb-3 leading-5'>Caste Certificate</p>
              <p className='sm:text-center sm:text-xl overflow-hidden overflow-ellipsis leading-4 sm:leading-6 text-sm text-justify'>
                The <span className='text-[#ff671f] font-medium'>SAROVER (Self Attested Report Of Vintage Electoral Roll)</span> streamlines the process of obtaining a caste certificate by providing authenticated personal details, which can be used as evidence of your caste during application.
              </p>
            </div>
          </div>
        }
        backComponent={
          <div>
            <img className="rounded-lg sm:m-h-64 md:h-64 lg:h-full w-full" src={image4} alt="" />
          </div>
        }
      />

      <ReactFlipCard
        containerStyle={{ width: 'fit-content', height: 'max-content', maxWidth: '250px', margin: 'auto' }}
        frontComponent={
          <div
            className='h-full shadow-lg sm:p-4 px-2 pt-3 border-2 border-gray-500 rounded-md flex flex-col bg-cover bg-center bg-no-repeat relative'
            style={{ backgroundImage: `url(${backgroundImage})` }}
          >
            <div className="absolute inset-0 bg-white bg-opacity-90 rounded-md"></div>
            <div className="relative z-10">
              <p className='uppercase font-bold text-lg text-center mb-3 leading-5'>Compensation for refugee (NPR)</p>
              <p className='sm:text-center sm:text-xl overflow-hidden overflow-ellipsis leading-4 sm:leading-6 text-sm text-justify'>
                The <span className='text-[#ff671f] font-medium'>SAROVER (Self Attested Report Of Vintage Electoral Roll)</span> aids in securing compensation for refugees by serving as proof of identity and residency, facilitating the application process for NPR-related benefits.
              </p>
            </div>
          </div>
        }
        backComponent={
          <div>
            <img className="rounded-lg sm:m-h-64 md:h-64 lg:h-full w-full" src={image5} alt="" />
          </div>
        }
      />
    </div>

  );
}

export default ImageSelector;
