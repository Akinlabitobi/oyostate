import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const areaCommandsList = [
  "AFIJIO", "AKINYELE", "ATIBA", "ATISBO", "EGBEDA", "IBADAN NORTH",
  "IBADAN NORTH EAST", "IBADAN NORTH WEST", "IBADAN SOUTH EAST",
  "IBADAN SOUTH WEST", "IBARAPA CENTRAL", "IBARAPA EAST", "IBARAPA NORTH",
  "IDO", "IREPO", "ISEYIN", "ITESIWAJU", "IWAJOWA", "KAJOLA", "LAGELU",
  "OGBOMOSHO NORTH", "OGBOMOSHO SOUTH", "OGO-OLUWA", "OLORUNSOGO",
  "OLUYOLE", "ONA-ARA", "ORELOPE", "ORI-IRE", "OYO EAST", "OYO WEST",
  "SAKI EAST", "SAKI WEST", "SURULERE"
];

const areaCommanders = [
  {
    name: "AFIJIO AREA COMMAND",
    commander: "DSM S.O AKINYEMI",
    image: "/image/Afijio.jpeg",
    units: ["AKINMORIN ", "AWE", "FIDITI", "ILORA", "SPED"],
  },
  {
    name: "AKINYELE AREA COMMAND",
    commander: "DSM SULAIMON SODIQ O.",
    image: "/image/Akinyele.jpg",
    units: ["Orogun", "Ajibode", "Sasa", "Ojoo", "Akingbile", "Moniya", "Otun"],
  },
  {
    name: "ATIBA",
    commander: "DSM SEGUN ISAAC OGUNGBENRO",
    image: "/image/atiba.jpg",
    units: ["ISALE-OYO Unit", "EMMANUEL ALAYANDE UNIVERSIT OF EDUCATION Unit", "SAABO Unit", "F.G.G.C Unit"],
  },
  {
    name: "ATISBO",
    commander: "DSM ",
    image: "/image/",
    units: ["ISALE-OYO Unit", "EMMANUEL ALAYANDE UNIVERSIT OF EDUCATION Unit", "SAABO Unit", "F.G.G.C Unit"],
  },
  {
    name: "EGBEDA AREA COMMAND",
    commander: "DSM OLADEJI OLAMIDE",
    image: "/image/Egbeda.jpg",
    units: ["Olode Unit", "Gbagi Unit", "Badeku Unit", "Ogungbade Unit", "Macc Unit"],
  },
  {
    name: "IBADAN NORTH AREA COMMAND",
    commander: "DSM OJEBIYI DAMILARE S.",
    image: "/image/ibadan north.jpg",
    units: ["MOKOLA Unit", "ORITA-MEFA Unit", "ALARO Unit", "IJOKODO Unit", "AGBOWO Unit", "ASHI Unit", "G.R.A. Unit", "SABO Unit", "SANGO Unit", "BODIJA Unit"],
  },
  {
    name: "IBADAN NORTH EAST AREA COMMAND",
    commander: "DSM OLAOLUWA.",
    image: "/image/ibadan northeast.jpg",
    units: ["IWOROAD Unit", "OREMEJI Unit", "AGUGU Unit", "OLUBADAN UNIT", "AAUA UNIT"],
  },
  {
    name: "IBADAN NORTH WEST AREA COMMAND",
    commander: " DSM Oyetunde Promise Tobi",
       image: "/image/ibadan northwest.jpeg",
    units: ["Eleyele Central Command", "Onireke Command", "Federal Cooperative Command", "Federal Forestry Command  (FCF Command)", "Hygiene Command"],
  },
  {
    name: "IBADAN SOUTH EAST AREA COMMAND",
    commander: "DSM TIJANI ABDULAFEEZ OLAREWAJU",
    image: "/image/ibadansoutheast.jpg",
    units: ["AJET COMMAND", "ICA COMMAND", "KUDETI COMMAND", "MOLETE COMMAND", "ODINJO COMMAND", "ONIYERE COMMAND", "OSUNGBADE COMMAND"],
  },

  {
    name: "IBARAPA NORTH AREA COMMAND",
    commander: "DSM ADEDOKUN AANU BABATUNDE ",
    image: "/image/ibarapa north.jpeg",
    units: ["Tapa Unit Command ", "Ayete Unit Command", "Igangan Unit Command", "Aakomare Unit Command"],
  },
  {
    name: "IBARAPA CENTRAL AREA COMMAND",
    commander: "DSM ADEWUYI SHARAFADEEN",
    image: "/image/ibarapa center.jpg",
    units: ["IFELOJU", "BABA ASO", "IBEREKODO", "OKE ISERIN", "IGBOORA CENTRAL", "OKE ODO", "IDERE", "EJIWERE"],
  },
  {
    name: "IDO AREA COMMAND",
    commander: "DSM Oludare David Iyanuoluwa",
    image: "/image/ido.jpeg",
    units: ["Apata Unit", "Omi-Adio Unit", "Bembo Unit", "Ido Unit", "Apete Unit", "Orisun Unit", "Bako Unit", "Owode Unit", "Idisin Unit"],
  },
  {
    name: "ISEYIN AREA COMMAND",
    commander: "DSM OYELADE OLUWATOSIN TAYO",
    image: "/image/Iseyin.jpg",
    units: ["ADO AWA", "EBEDI", "OSOOGUN"],
  },
  {
    name: "ITESIWAJU AREA COMMAND",
    commander: "AGORO ILYAAS ABIMBOLA",
    role: "Area Commandant",
    image: "/image/itesiwaju.jpg",
    units: ["BABAODE", "IPAPO", "OKAKA", "OTU"],
  },
  {
    name: "KAJOLA/IWAJOWA AREA COMMAND",
    commander: "DSM OGUNLEKE ADEOLA EMMANUEL",
    image: "/image/kajola.jpg",
    units: ["IGANNA", "ILERO", "ISEMI-ILE", "IWERE-ILE", "SURPRISE"],
  },
  {
    name: "LAGELU",
    commander: "SUPT. AKINLEYE MUIDEEN ABIOLA",
    image: "/image/lagelu.jpg",
    units: ["ADELEYE COMMAND", "AGRIC COMMAND", "IKUMAPAYI COMMAND", "KUTE COMMAND", "MONATAN COMMAND", "OLORUNDA COMMAND"],
  },
  {
    name: "OGBOMOSO NORTH AREA COMMAND",
    commander: "DSM Ademola Oluwafemi",
    image: "/image/",
    units: ["Aaje Unit", "Best Legacy", "Lautech", "Oke-Owode Unit", "Ori-oke Unit", "Orita-naira Unit"],
  },
  {
    name: "OGO-OLUWA",
    commander: "OLAKANMI JUEL",
    image: "/image/ogo oluwa.jpg",
    units: ["Ajawa Unit", "Idewure Unit", "Lagbedu Unit", "Obada Unit"],
  },
  {
    name: "OLUYOLE AREA COMMAND",
    commander: "DSM JOSEPH ADOLE DAVID",
    image: "/image/oluyole.jpg",
    units: ["ABAAFA UNIT", "CHALLENGE UNIT", "MUSLIM UNIT", "OLUNDE UNIT", "SANYO UNIT", "TMM UNIT"],
  },
  {
    name: "ONA ARA AREA COMMAND",
    commander: "DSM  Akehinde idowu",
    image: "/image/ona-ara.jpeg",
    units: [ "Bioku Araba Command", "Idi -iroco Command", "Moga Command", "Ogbere Oloba Command", "Olounsogo Command"],
  },
  {
    name: "OYO EAST",
    commander: "DSM ADENIYI SIMEON A",
    image: "/image/Oyo East.jpg",
    units: ["DAY STAR Unit", "DURBA Unit", "GTC Unit", "OBA ADEYEMI Unit", "PEACE Unit"],
  },
  {
    name: "OYO WEST AREA COMMAND",
    commander: "Yusuff Musa Kehinde",
    image: "/image/",
    units: ["Emmanuel Alayande Model Unit", "Fasola Unit", "Isokun Unit", "Ladigbolu Unit", "Opapa Unit", "Oyo-Central Unit"],
  },
  {
    name: "SAKI EAST AREA COMMAND",
    commander: "OWOADE SOLOMON ADESOLA",
    image: "/image/sakieast.jpg",
    units: [ "Alagbonle", "16hill - Ogboroo", "Alamodu", "Oloje", "Sepeteri"],
  },
  {
    name: "SAKI WEST AREA COMMAND",
    commander: "DSM ODUKUNLE FELIX AYORINDE",
    image: "/image/saki west.jpg",
    units: ["Ajegunle Unit", "Alade Unit", "Asabari Unit", "Challenge Unit", "Down-hill Unit", "Tops Unit"],
  },
  {
    name: "SURULERE AREA COMMAND",
    commander: "Supt Adegboyega Segun Moses",
    image: "/image/surulere.jpg",
    units: ["Gambari Unit Command", "Iresapa Command", "Oko Command"],
  },
];

export default function AreaCommands() {
  return (
    <div className="bg-white min-h-screen">
      {/* Logo Header */}
      <div className="logo">
        <h3 className="text-2xl md:text-3xl">OYO STATE COMMAND</h3>
      </div>
      
      {/* Navigation */}
      <Navbar />
      
      <div className="p-6 relative">
        <div className="absolute top-24 left-6 z-10">
          <Link href="/" className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            ← Back
          </Link>
        </div>

        <h1 className="text-4xl font-bold text-center mb-4 mt-20 text-blue-900">
          Oyo State Area Commands
        </h1>
        <p className="text-center text-gray-600 mb-12 text-lg">Complete List of 33 Local Government Areas</p>

        {/* List of Area Commands */}
        <div className="bg-gradient-to-br from-blue-50 to-white p-8 rounded-2xl shadow-xl mb-12 max-w-6xl mx-auto border-2 border-blue-100">
          <h2 className="text-2xl font-bold mb-6 text-blue-900">List of Area Commands</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ul className="space-y-3">
              {areaCommandsList.slice(0, 10).map((command, index) => (
                <li key={index} className="flex items-center space-x-2 text-gray-800 font-medium">
                  <span className="text-green-600 text-xl">✓</span>
                  <span>{command}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {areaCommandsList.slice(10, 20).map((command, index) => (
                <li key={index} className="flex items-center space-x-2 text-gray-800 font-medium">
                  <span className="text-green-600 text-xl">✓</span>
                  <span>{command}</span>
                </li>
              ))}
            </ul>
            <ul className="space-y-3">
              {areaCommandsList.slice(20).map((command, index) => (
                <li key={index} className="flex items-center space-x-2 text-gray-800 font-medium">
                  <span className="text-green-600 text-xl">✓</span>
                  <span>{command}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Area Commanders and Units */}
        <div className="bg-gradient-to-br from-white to-blue-50 p-8 rounded-2xl shadow-xl max-w-6xl mx-auto border-2 border-blue-100">
        <h2 className="text-2xl font-bold mb-8 text-blue-900">Area Commanders and Units</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {areaCommanders.map((area, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg p-6 border-2 border-blue-100 hover:border-blue-400 transition-all hover:shadow-2xl transform hover:-translate-y-1">
              <div className="flex flex-col items-center mb-4">
                <div className="relative w-40 h-40 mb-4">
                  <Image
                    src={area.image || "/image/placeholder.jpg"}
                    alt={area.commander}
                    fill
                    className="rounded-full border-4 border-blue-200 object-cover shadow-lg"
                  />
                </div>
                <h3 className="text-lg font-bold text-center text-blue-900 mb-2">{area.name}</h3>
                <div className="bg-blue-50 px-4 py-2 rounded-lg border border-blue-200 mb-3">
                  <p className="text-sm font-semibold text-center text-blue-800">
                    {area.role || "Area Commander"}
                  </p>
                  <p className="text-sm text-center text-blue-600 font-medium">{area.commander}</p>
                </div>
              </div>
              <div className="bg-gradient-to-r from-blue-50 to-white p-4 rounded-lg border border-blue-100">
                <p className="text-xs font-bold text-blue-900 mb-2 uppercase">Units:</p>
                <ul className="space-y-1">
                  {area.units.map((unit, unitIndex) => (
                    <li key={unitIndex} className="text-sm text-gray-700 flex items-start">
                      <span className="text-blue-500 mr-2">•</span>
                      <span>{unit}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      </div>
      
      <Footer />
    </div>
  );
}
