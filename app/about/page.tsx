export default function HomePage() {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center bg-gray-50 text-center p-10">
      <h1 className="text-5xl font-bold text-blue-700 mb-6">
        Welcome to Contractor Website
      </h1>
      <p className="text-lg text-gray-700 max-w-2xl">
        We provide reliable and professional contracting, renovation, and construction
        services across Jammu & Kashmir. Our mission is to make your projects seamless,
        efficient, and affordable.
      </p>

      <div className="mt-10 space-x-6">
        <a
          href="/about"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Learn More
        </a>
        <a
          href="/contact"
          className="px-6 py-3 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}
