import { CardProps } from '../../interfaces';
import Button from './Button';

const Card: React.FC<CardProps> = ({
  title,
  description,
  imageUrl,
  price,
  rating,
  onButtonClick,
}) => {
  return (
    <div className="max-w-sm rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-white">
      {/* Image Section */}
      <div className="h-48 bg-gray-200 relative">
        <img 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Content Section */}
      <div className="p-6">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-semibold text-gray-900 truncate flex-1 mr-2">
            {title}
          </h3>
          <div className="flex items-center bg-blue-100 px-2 py-1 rounded">
            <span className="text-blue-700 font-medium">⭐ {rating}</span>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {description}
        </p>
        
        <div className="flex justify-between items-center">
          <div className="text-2xl font-bold text-gray-900">
            ${price}
            <span className="text-sm font-normal text-gray-600"> / night</span>
          </div>
          
          <Button 
            text="Book Now" 
            onClick={onButtonClick || (() => console.log('Book clicked'))}
            variant="primary"
          />
        </div>
      </div>
    </div>
  );
};

export default Card;
