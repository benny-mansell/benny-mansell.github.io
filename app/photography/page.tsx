import Nav from "../components/Nav";
import Photo from "../components/Photo";

export default function Photography() {
  return (
    <div className="w-screen w-full h-full">
      <main className="bg-gradient-to-b from-gray-800 via-gray-700 to-gray-900 flex flex-col md:flex-row h-full min-w-full justify-evenly pb-24">
        
        {/* Navigation Section */}
        <div className="flex flex-col md:w-80 shrink-0">
          <Nav />
        </div>

        {/* Photo Gallery Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center lg:w-[832px] max-w-full">

          <Photo
            src="/Images/Cefalu Water Edit copy.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">
                  Cefalù, Sicily
                </h2>
                <p className="text-zinc-100 text-sm italic mt-1">
                  
                </p>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Lake Merrit Sun.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Oakland, CA</h2>
                <p className="text-zinc-100 text-sm italic mt-2"></p>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Miles at Yuba.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Yuba River, CA</h2>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Jaca Rock.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Jaca, Spain</h2>
              </div>
            }
            width="600px"
          />

          <Photo
            src="/Images/Toros.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Madrid, Spain</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Haight.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">San Francisco, CA</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Fen in Tangier.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Tangier, Morocco</h2>
              </div>
            }
            width="800px"
          />
           <Photo
            src="/Images/SF Split.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">San Francisco, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Mbire Hooping.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Berkeley, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Dante in Cefalú.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Cefalú, Italy</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Jorja.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">San Francisco, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Boys at Pellegrino.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Palermo, Italy</h2>
              </div>
            }
            width="600px"
            />
          <Photo
            src="/Images/Los Roots.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Oakland, CA</h2>
              </div>
            }
            width="600px"
          />
           <Photo
            src="/Images/Ollieboe.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Russian River, CA</h2>
              </div>
            }
            width="600px"
          />
           <Photo
            src="/Images/Mojo Trombone.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Amherst, MA</h2>
              </div>
            }
            width="450px"
          />
           <Photo
            src="/Images/Miguel and Jesus.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Amherst, MA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Jadybo and Karma.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Oakland, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Kieran Beach.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/Mbire Rooftop.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="450px"
          />
           <Photo
            src="/Images/Cornell.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Ithaca, NY</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/Gianni SDP.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Amherst, MA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/badlands.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Badlands, SD</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/yellowstone.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Yellowstone, WY</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/beavervalley.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Yellowstone, WY</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/ziongigi.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Zion, UT</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/arjuna.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Oakland, CA</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/stoplight.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/kormex2.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="600px"
          />
           <Photo
            src="/Images/seoul.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/moroccoflag.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Tangier, Morocco</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/salamanca.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Salamanca, Spain</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/asilahbench.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Asilah, Morocco</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/cinqueterra.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Cinqueterra, Italy</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/sf gang.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">San Francisco, CA</h2>
              </div>
            }
            width="600px"
          />
           <Photo
            src="/Images/ebube beach.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/sunday1.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/sunday2.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/sunday3.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/sunday4.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="450px"
          />
          <Photo
            src="/Images/sunday5.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="450px"
          />
           <Photo
            src="/Images/sunday6.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Los Angeles, CA</h2>
              </div>
            }
            width="600px"
          />
          <Photo
            src="/Images/orange whip.jpg"
            content={
              <div className="text-center mt-3">
                <h2 className="text-2xl font-bold text-zinc-100">Oakland, CA</h2>
              </div>
            }
            width="450px"
          />
        </div>
        
      </main>
    </div>
  )
}