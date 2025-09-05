import React from "react";
import qrcode from "../../assets/logos/Website Assest/app-qr.png"// Update path as needed
import AppMockup from "../../assets/logos/Website Assest/Frame 48097149.png"; // Replace with your mobile app screenshot

const OnTheGoSection = () => {
  return (
    <section data-aos="fade-up" className=" font-poppins bg-white py-20 px-4 md:px-20">
      <div data-aos="fade-up" className="grid md:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
        {/* Left: QR Code */}
        <div data-aos="fade-up"className="mb-20 ">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-10">
            On The Go
          </h2>
          <p className="text-gray-600 text-base mb-6 max-w-md mb-20">
            We believe that everyone should be able to wield technology while learning trading.
            Use Bluestock on the go, on your mobile device. Experience the ultimate trading
            experience on Android or iOS.
          </p>
          <div data-aos="fade-up" className="flex items-center gap-4">
            <img
              src={qrcode}
              alt="QR Code"
              className="w-40 h-40 object-contain"
            />
            <div>
              <h3 className="text-blue-700 font-bold text-lg mb-1">
                Scan and download
              </h3>
              <p className="text-sm text-gray-600">
                Use your android device to download the app
              </p>
            </div>
          </div>
        </div>

        {/* Right: App Mockup Image */}
        <div className="flex justify-center">
          <img
            src={AppMockup}
            alt="App Screenshot"
            className="w-[350px] md:w-[400px] rounded-xl "
          />
        </div>
      </div>

      {/* App Banner */}
      <div className="bg-[#edf1ff] mt-16 md-10 px-6 md:px-20 flex flex-col md:flex-row justify-between items-center text-center md:text-left rounded-xl">
        <h3 className="text-xl md:text-2xl font-bold text-black mb-4 md:mb-0">
          <span className="text-blue-600">Bluestock App 2.0</span> is Live Now!
        </h3>
        <div className="flex gap-4">
          <a href="https://play.google.com/store/apps/details?id=in.bluestock.app&hl=en_IN" target="_blank" rel="noopener noreferrer">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
              alt="Get it on Google Play"
              className="h-12"
            />
          </a>
          <a href="https://www.apple.com/app-store/" target="_blank" rel="noopener noreferrer">
            <img
              src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg"
              alt="Download on the App Store"
              className="h-12"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default OnTheGoSection;
