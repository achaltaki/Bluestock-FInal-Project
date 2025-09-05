import React from "react";

const highData = [
  { company: "Indian Railway Finance", price: "113.40", high: "114.00" },
  { company: "Firstsource Solution", price: "209.90", high: "217.00" },
  { company: "HCL Tech.", price: "1,540.80", high: "1,555.00" },
  { company: "ONGC", price: "223.40", high: "224.75" },
  { company: "Avanti Feeds", price: "543.30", high: "581.40" },
  { company: "Coforge", price: "6,592.70", high: "6,615.00" },
  { company: "Infibeam Avenues", price: "26.55", high: "27.50" },
  { company: "Tata Power", price: "367.75", high: "368.15" },
  { company: "Bank Of India", price: "129.10", high: "130.10" },
  { company: "Tata Consumer Products", price: "1,159.00", high: "1,165.55" },
  { company: "Zomato", price: "133.55", high: "141.05" },
  { company: "Tata Motors", price: "816.45", high: "818.55" },
  { company: "Rail Vikas Nigam", price: "203.25", high: "207.00" },
  { company: "IRCTC", price: "951.20", high: "962.00" },
  { company: "Union Bank Of India", price: "131.20", high: "132.50" },
];

const lowData = [
  { company: "Mukesh Babu Fin Serv", price: "149.10", change: "+20%" },
  { company: "Jupiter Infomedia", price: "50.20", change: "+19.53%" },
  { company: "Jigar Cables", price: "66.45", change: "+19.45%" },
  { company: "Dhanlaxmi Bank", price: "36.30", change: "+19.30%" },
  { company: "CNI Research", price: "4.00", change: "+19.30%" },
  { company: "Manomay Tex India", price: "193.10", change: "+19.30%" },
  { company: "Eastern Logica Info", price: "1,328.80", change: "+19.18%" },
  { company: "Ansial Buildwell", price: "119.99", change: "+18.41%" },
  { company: "Upsurge Investment", price: "55.60", change: "+18.20%" },
  { company: "Paired Technologies", price: "210.60", change: "+17.45%" },
  { company: "Service Care", price: "67.50", change: "+17.23%" },
  { company: "Zodiac Ventures", price: "23.94", change: "+16.33%" },
  { company: "Mitcon Consultancy", price: "105.85", change: "+16.07%" },
  { company: "Ashiana Housing", price: "311.35", change: "+15.64%" },
  { company: "Xelpmoc Design", price: "127.70", change: "+14.65%" },
];

const MarketMovers = () => {
  return (
    <section data-aos="fade-up" className=" font-poppins bg-white py-16 px-4 md:px-20 max-w-7xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-bold text-black mb-2">Market Movers</h2>
      <p className="text-gray-600 mb-10">
        Learn about Stock market updates today — 52 Week Highs, 52 week Lows and more.
      </p>

      <div data-aos="fade-up" className=" font-poppins grid md:grid-cols-2 gap-8">
        {/* 52 Week High Table */}
        <div className="border rounded-xl overflow-hidden shadow-sm">
          <div className="bg-blue-50 px-6 py-4 flex justify-between items-center">
            <h3 className="font-semibold text-blue-700">📈 52 Week High</h3>
            <div className="text-sm text-blue-600 space-x-4">
              <span className="cursor-pointer underline">NSE</span>
              <span className="text-gray-400">BSE</span>
            </div>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="text-gray-500 bg-gray-50 border-t border-b">
              <tr>
                <th className="px-6 py-3 font-medium">COMPANY</th>
                <th className="px-6 py-3 font-medium">PRICE <span className="text-xs">Rs.</span></th>
                <th className="px-6 py-3 font-medium">DAY HIGH <span className="text-xs">Rs.</span></th>
              </tr>
            </thead>
            <tbody>
              {highData.map((item, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{item.company}</td>
                  <td className="px-6 py-3">{item.price}</td>
                  <td className="px-6 py-3">{item.high}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-center text-sm py-3 text-blue-600 underline cursor-pointer">
            View All 52 Week High
          </div>
        </div>

        {/* 52 Week Low Table */}
        <div data-aos="fade-up" className="border rounded-xl overflow-hidden shadow-sm">
          <div className="bg-blue-50 px-6 py-4 flex justify-between items-center">
            <h3 className="font-semibold text-blue-700">📉 52 Week LOW</h3>
            <div className="text-sm text-blue-600 space-x-4">
              <span className="cursor-pointer underline">NSE</span>
              <span className="text-gray-400">BSE</span>
            </div>
          </div>
          <table className="w-full text-sm text-left">
            <thead className="text-gray-500 bg-gray-50 border-t border-b">
              <tr>
                <th className="px-6 py-3 font-medium">COMPANY</th>
                <th className="px-6 py-3 font-medium">PRICE <span className="text-xs">Rs.</span></th>
                <th className="px-6 py-3 font-medium">CHANGE %</th>
              </tr>
            </thead>
            <tbody>
              {lowData.map((item, i) => (
                <tr key={i} className="hover:bg-gray-50">
                  <td className="px-6 py-3">{item.company}</td>
                  <td className="px-6 py-3">{item.price}</td>
                  <td className="px-6 py-3 text-green-600 font-semibold">{item.change}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="text-center text-sm py-3 text-blue-600 underline cursor-pointer">
            View All Gainers
          </div>
        </div>
      </div>
    </section>
  );
};

export default MarketMovers;
