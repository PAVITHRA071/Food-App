const About = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">About FoodieExpress</h1>
          <p className="text-orange-100 text-lg">Connecting food lovers with the best local restaurants</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12 space-y-12">
        {/* Story */}
        <div className="bg-white rounded-2xl shadow-sm p-8 flex flex-col md:flex-row gap-8 items-center">
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Our Story 🍽️</h2>
            <p className="text-gray-600 leading-relaxed">
              FoodieExpress was founded in 2020 with a simple mission: make great food accessible to everyone. 
              We started as a small team passionate about food and technology, partnering with local restaurants 
              to bring their best dishes right to your doorstep. Today, we work with hundreds of restaurants 
              across multiple cities, serving thousands of happy customers every day.
            </p>
          </div>
          <img
            src="/images/food.jpeg"
            alt="Our story"
            className="w-full md:w-64 h-48 object-cover rounded-2xl shadow"
          />
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="text-4xl mb-4">🎯</div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed">
              To deliver not just food, but joy. We believe every meal should be an experience — 
              fresh, timely, and made with love. Our mission is to bridge the gap between great 
              restaurants and hungry customers through seamless technology and reliable delivery.
            </p>
          </div>
          <div className="bg-white rounded-2xl shadow-sm p-8">
            <div className="text-4xl mb-4">🌟</div>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Our Vision</h2>
            <p className="text-gray-600 leading-relaxed">
              To become India's most loved food delivery platform — where every restaurant, 
              big or small, gets equal opportunity to shine, and every customer gets the food 
              they love in minutes, not hours.
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="bg-orange-500 rounded-2xl p-8 text-white">
          <h2 className="text-2xl font-bold text-center mb-8">We're proud of these numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "500+", label: "Restaurants" },
              { value: "50K+", label: "Happy Customers" },
              { value: "1M+", label: "Orders Delivered" },
              { value: "4.8★", label: "Average Rating" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl font-extrabold">{stat.value}</div>
                <div className="text-orange-100 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Values */}
        <div className="bg-white rounded-2xl shadow-sm p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: "⚡", title: "Speed", desc: "Lightning-fast delivery, every time." },
              { icon: "💚", title: "Quality", desc: "Only fresh, quality food from trusted kitchens." },
              { icon: "🤝", title: "Trust", desc: "Transparent pricing, no hidden charges." },
            ].map((v) => (
              <div key={v.title} className="text-center p-4">
                <div className="text-4xl mb-3">{v.icon}</div>
                <h3 className="font-bold text-gray-800 mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
