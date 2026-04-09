const ContactUs = () => {
  return (
    <section className="pt-32 px-6 max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-8 text-center">
        Contact Us
      </h2>

      <form className="grid gap-6 bg-gray-100 dark:bg-gray-900 p-8 rounded-xl">

        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Name
          </label>
          <input
            type="text"
            className="w-full p-3 rounded bg-white dark:bg-black border border-gray-300 dark:border-gray-700 text-black dark:text-white"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Email
          </label>
          <input
            type="email"
            className="w-full p-3 rounded bg-white dark:bg-black border border-gray-300 dark:border-gray-700 text-black dark:text-white"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium text-gray-700 dark:text-gray-300">
            Message
          </label>
          <textarea
            rows="4"
            className="w-full p-3 rounded bg-white dark:bg-black border border-gray-300 dark:border-gray-700 text-black dark:text-white"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white py-3 rounded hover:scale-105 transition"
        >
          Send Message
        </button>

      </form>
    </section>
  );
};

export default ContactUs;
