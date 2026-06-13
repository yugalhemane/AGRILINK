import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import SearchFilters from '../dashboard/SearchFilters';

describe('SearchFilters', () => {
  const mockOnSearch = jest.fn();
  const mockOnReset = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders search input and filters', () => {
    render(<SearchFilters onSearch={mockOnSearch} onReset={mockOnReset} />);
    
    expect(screen.getByPlaceholderText(/search crops/i)).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/location/i)).toBeInTheDocument();
  });

  it('calls onSearch with filters when search button is clicked', () => {
    render(<SearchFilters onSearch={mockOnSearch} onReset={mockOnReset} />);
    
    const searchInput = screen.getByPlaceholderText(/search crops/i);
    fireEvent.change(searchInput, { target: { value: 'wheat' } });
    
    const searchButton = screen.getByText(/search/i);
    fireEvent.click(searchButton);
    
    expect(mockOnSearch).toHaveBeenCalledWith({ search: 'wheat' });
  });

  it('calls onReset when reset button is clicked', () => {
    render(<SearchFilters onSearch={mockOnSearch} onReset={mockOnReset} />);
    
    const searchInput = screen.getByPlaceholderText(/search crops/i);
    fireEvent.change(searchInput, { target: { value: 'wheat' } });
    
    const resetButton = screen.getByRole('button', { name: '' });
    fireEvent.click(resetButton);
    
    expect(mockOnReset).toHaveBeenCalled();
  });
});

