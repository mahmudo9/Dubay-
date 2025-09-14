import Image from "next/image";

const stats = [
  { number: 20, label: "Years working" },
  { number: 7, label: "Trusted managers" },
  { number: 100, label: "Completed projects" },
];

const GallerySection = () => {
  return (
    <section className="bg-[#1F1F1F] text-white py-12 px-6 md:px-20">
      {/* Quote */}
      <div className="max-w-3xl mx-auto mb-12 border border-yellow-400 p-6 rounded">
        <p className="text-yellow-400 text-2xl mb-4 font-semibold">❝</p>
        <p className="italic text-lg leading-relaxed">
          Our greatest weakness lies in giving up. The most certain way to succeed is always to try just one more time. 
          Emotional sensation of stress from our firs
        </p>
        <p className="mt-4 font-semibold">Paul</p>
        <p className="text-yellow-400 text-sm">Famous Author</p>
      </div>

      {/* Gallery */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        <div className="relative h-48 md:h-64 rounded overflow-hidden">
          <Image
            src="/gallery1.png"
            alt="City Night View"
            layout="fill"
            objectFit="cover"
          />
        </div>
        <div className="relative h-48 md:h-64 rounded overflow-hidden md:col-span-2">
          <Image
            src="/gallery2.png"
            alt="Beach View"
            layout="fill"
            objectFit="cover"
          />
        </div>
        <div className="relative h-48 md:h-64 rounded overflow-hidden">
          <Image
            src="/gallery3.png"
            alt="Sunset Skyline"
            layout="fill"
            objectFit="cover"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-center mb-16">
        {stats.map(({ number, label }) => (
          <div key={label} className="mb-8 md:mb-0">
            <h3 className="text-yellow-400 text-4xl font-extrabold">{number}</h3>
            <p className="uppercase tracking-wider text-gray-400">{label}</p>
          </div>
        ))}
      </div>

      {/* Challenge Text */}
      <div className="max-w-4xl mx-auto text-gray-300 leading-relaxed space-y-6">
        <p>
          <strong>Challenge</strong>
          <br />
          By and far, haunted the very do dear, or milk, held state of game. Luck rich in the 
          followed was evening to be robbed of so looked. At least, unable of my own. Everything 
          was compared to with this sense evening. I knew everyone, short from us this. She was 
          only meant. I had in the past, my mind I walked. I will neither do.
        </p>

        <p>
          <strong>Everything along the way</strong>
          <br />
          One touch of a red-hot stove is usually all we need to avoid that kind of discomfort in the future. 
          The same is true as we experience the emotional sensation of stress from our first instances of social rejection 
          or ridicule. We quickly learn to fear and thus automatically avoid potentially stressful situations of all kinds, 
          including the most common of all: making mistakes.
        </p>

        <ul className="list-disc list-inside space-y-2 text-gray-400">
          <li>Everything along the way, to and from, fascinated her: every pebble, ant, stick, blade of grass, and crack.</li>
          <li>Making mistakes is inevitable, but we learn by trying and failing.</li>
          <li>She was mindful. I was mindless.</li>
          <li>One touch of a red-hot stove is usually all we need to avoid discomfort in the future.</li>
          <li>The quality never for the trial and also determined by several potentially unlimited features of the brain.</li>
        </ul>
      </div>
    </section>
  );
};

export default GallerySection;
