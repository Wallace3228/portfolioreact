
import profile from "../assets/profile.jpg";

function Home() {
  return (
    <section id="home" className="flex flex-col items-center text-center">
    <img src={profile} alt="Mi foto" className="w-32 h-32 md:w-48 md:h-48 rounded-full mb-4" />

      <h2 className="text-2xl font-semibold">¡Greetings! I'm Alex Matilla</h2>
      <p className="text-gray-600 dark:text-gray-300">I'm a Software developer currently studying at the Polithecnic University of Catalonia (UPC).</p>
    </section>
  );
}

export default Home;

/*<img src={profile} alt="Mi foto" className="w-32 h-32 rounded-full mb-4" />*/
