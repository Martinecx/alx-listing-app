import { NextPage } from 'next';
import Card from '../components/common/Card';
import Button from '../components/common/Button';

const Home: NextPage = () => {
  const handleBookClick = () => {
    alert('Booking functionality coming soon!');
  };

  const sampleCardData = {
    title: 'Modern Apartment in Downtown',
    description: 'Beautiful modern apartment with amazing city views. Perfect for couples and business travelers.',
    imageUrl: '/assets/placeholder.jpg',
    price: 120,
    rating: 4.89,
    onButtonClick: handleBookClick,
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            ALX Listing App
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing places to stay around the world
          </p>
        </header>

        {/* Demo Section */}
        <section className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Featured Property
            </h2>
            <Button 
              text="Explore All Properties" 
              onClick={() => console.log('Explore clicked')}
              variant="secondary"
            />
          </div>
          
          {/* Card Demo */}
          <div className="flex justify-center">
            <Card {...sampleCardData} />
          </div>
        </section>

        {/* Project Info */}
        <section className="mt-16 text-center">
          <div className="bg-white rounded-lg shadow-sm p-6 max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-2">
              Project Setup Complete ✅
            </h3>
            <p className="text-gray-600">
              This ALX Listing App has been successfully scaffolded with Next.js, TypeScript, TailwindCSS, and ESLint. The foundation is ready for building the complete Airbnb clone.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Home;
