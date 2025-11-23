// Card component props interface
export interface CardProps {
  title: string;
  description: string;
  imageUrl: string;
  price: number;
  rating: number;
  onButtonClick?: () => void;
}

// Button component props interface
export interface ButtonProps {
  text: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}
