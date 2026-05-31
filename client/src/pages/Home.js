import React from "react";
import {
  FaLeaf,
  FaRecycle,
  FaTint,
  FaUsers,
  FaTree,
  FaCalendarAlt,
} from "react-icons/fa";

const Home = () => {
  return (
    <div className="font-sans bg-[#f8f7f2] text-gray-800">
      {/* NAVBAR */}
      <nav className="bg-white shadow-sm px-10 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2909/2909763.png"
            alt=""
            className="w-12"
          />
          <div>
            <h1 className="font-bold text-2xl text-green-800">
              MAKE DEHRADUN GREEN
            </h1>
            <p className="text-xs text-gray-500">
              Let's Bring Back What We Lost
            </p>
          </div>
        </div>

        <div className="hidden md:flex gap-8 font-medium">
          <a href="/">Home</a>
          <a href="/">About Us</a>
          <a href="/">Our Work</a>
          <a href="/">Get Involved</a>
          <a href="/">Events</a>
          <a href="/">Gallery</a>
          <a href="/">Resources</a>
          <a href="/">Contact</a>
        </div>

        <button className="bg-green-700 text-white px-6 py-3 rounded-lg">
          Join Us
        </button>
      </nav>

      {/* HERO */}
      <section className="grid md:grid-cols-2 min-h-[700px]">
        {/* LEFT */}
        <div
          className="relative bg-cover bg-center flex flex-col justify-center px-16"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1400&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-white/65"></div>

          <div className="relative z-10 max-w-xl">
            <h1 className="text-7xl font-serif leading-tight text-gray-900">
              Let's Get Back
              <br />
              <span className="text-green-800">What We Lost</span>
            </h1>

            <p className="mt-8 text-xl">
              Dehradun was once India's most beautiful green city.
              <span className="font-semibold text-green-800">
                {" "}
                Together, we can bring it back.
              </span>
            </p>

            <div className="flex gap-4 mt-8">
              <button className="bg-green-700 text-white px-8 py-4 rounded-lg">
                Take Action Now
              </button>

              <button className="bg-white border px-8 py-4 rounded-lg">
                Explore Our Work
              </button>
            </div>

            <div className="mt-16 inline-block bg-green-700 text-white px-5 py-2 rounded">
              DEHRADUN THEN
            </div>

            <h3 className="mt-4 text-3xl italic text-white drop-shadow-lg">
              Greener. Cleaner. Healthier.
            </h3>
          </div>
        </div>

        {/* RIGHT */}
        <div
          className="relative bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1611273426858-4506f0d4d5f4?auto=format&fit=crop&w=1400&q=80')",
          }}
        >
          <div className="absolute bottom-12 right-12">
            <div className="bg-black text-white px-4 py-2 rounded">
              DEHRADUN NOW
            </div>

            <h3 className="text-white text-3xl italic mt-3">
              Losing Green,
              <br />
              Losing Balance.
            </h3>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="max-w-7xl mx-auto py-16 px-6">
        <h2 className="text-center text-4xl font-bold mb-12">
          OUR MISSION
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          <Card
            icon={<FaTree />}
            title="Restore Green Cover"
            text="Plant more native trees and revive forests."
          />
          <Card
            icon={<FaRecycle />}
            title="Reduce Pollution"
            text="Keep our air and surroundings clean."
          />
          <Card
            icon={<FaTint />}
            title="Protect Natural Resources"
            text="Conserve water and biodiversity."
          />
          <Card
            icon={<FaUsers />}
            title="Build Strong Community"
            text="Create awareness and lasting change."
          />
        </div>
      </section>

      {/* HELP */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-center text-4xl font-bold mb-12">
          HOW YOU CAN HELP
        </h2>

        <div className="grid md:grid-cols-5 gap-5">
          <ActionCard
            img="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80"
            title="Plant A Tree"
            btn="Join Plantation Drives"
          />

          <ActionCard
            img="https://images.unsplash.com/photo-1528323273322-d81458248d40?auto=format&fit=crop&w=800&q=80"
            title="Clean Our City"
            btn="Join Clean-up Drives"
          />

          <ActionCard
            img="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
            title="Spread Awareness"
            btn="Request a Session"
          />

          <ActionCard
            img="https://images.unsplash.com/photo-1564419320461-6870880221ad?auto=format&fit=crop&w=800&q=80"
            title="Save Water"
            btn="Pledge Now"
          />

          <ActionCard
            img="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=800&q=80"
            title="Be A Volunteer"
            btn="Join Our Team"
          />
        </div>
      </section>

      {/* YAMUNA */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-center text-4xl font-bold">
          WHAT WE LOST – YAMUNA
        </h2>

        <p className="text-center mt-3 mb-10 text-gray-600">
          Once the lifeline of Dehradun. Now reduced to a polluted drain.
        </p>

        <div className="grid md:grid-cols-2 gap-8">
          <img
            src="https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=1200&q=80"
            alt=""
            className="rounded-xl h-[350px] object-cover"
          />

          <img
            src="https://images.unsplash.com/photo-1611273426858-4506f0d4d5f4?auto=format&fit=crop&w=1200&q=80"
            alt=""
            className="rounded-xl h-[350px] object-cover"
          />
        </div>
      </section>

      {/* IMPACT */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <h2 className="text-center text-4xl font-bold mb-10">
          OUR IMPACT SO FAR
        </h2>

        <div className="grid md:grid-cols-5 gap-4">
          <Stat icon={<FaTree />} value="15,000+" label="Trees Planted" />
          <Stat icon={<FaUsers />} value="2,500+" label="Volunteers" />
          <Stat icon={<FaLeaf />} value="80+" label="Schools Reached" />
          <Stat icon={<FaRecycle />} value="50 Tons+" label="Waste Collected" />
          <Stat
            icon={<FaCalendarAlt />}
            value="120+"
            label="Events Conducted"
          />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-green-100 py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <div>
            <h2 className="text-5xl font-serif text-green-900">
              The good news?
            </h2>

            <h3 className="text-4xl font-serif text-green-900">
              We can bring it all back.
            </h3>

            <p className="mt-4 text-lg">
              Every small action today creates a better tomorrow.
            </p>
          </div>

          <button className="bg-green-700 text-white px-10 py-5 rounded-xl mt-8 md:mt-0">
            Start Your Journey
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-white border-t py-12 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="font-bold text-green-800 text-2xl">
            MAKE DEHRADUN GREEN
          </h2>

          <p className="text-gray-500 mt-3">
            A community-driven initiative restoring Dehradun's natural beauty.
          </p>

          <p className="mt-8 text-sm text-gray-400">
            © 2024 Make Dehradun Green. All Rights Reserved.
          </p>
        </div>
      </footer>
    </div>
  );
};

const Card = ({ icon, title, text }) => (
  <div className="bg-white rounded-xl p-8 text-center shadow-sm border">
    <div className="text-5xl text-green-700 mb-4 flex justify-center">
      {icon}
    </div>
    <h3 className="font-bold text-xl">{title}</h3>
    <p className="mt-3 text-gray-600">{text}</p>
  </div>
);

const ActionCard = ({ img, title, btn }) => (
  <div className="bg-white rounded-xl overflow-hidden border shadow-sm">
    <img src={img} alt="" className="h-52 w-full object-cover" />
    <div className="p-5 text-center">
      <h3 className="font-bold text-lg">{title}</h3>

      <button className="mt-5 bg-green-700 text-white px-4 py-2 rounded">
        {btn}
      </button>
    </div>
  </div>
);

const Stat = ({ icon, value, label }) => (
  <div className="bg-white p-6 rounded-xl border text-center">
    <div className="text-green-700 text-4xl flex justify-center mb-3">
      {icon}
    </div>

    <h3 className="font-bold text-3xl">{value}</h3>
    <p className="text-gray-600">{label}</p>
  </div>
);

export default Home;