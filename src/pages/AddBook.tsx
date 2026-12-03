import React, { useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSwapShelf } from '../hooks/useSwapShelf';
import { BookForm } from '../components/forms/BookForm';
import { BookFormValues } from '../types';
import { STITCH_IMAGES } from '../utils/seedData';

export const AddBook: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { books, profile, settings, createBook, updateBook } = useSwapShelf();

  const editingBook = useMemo(() => (id ? books.find((b) => b.id === id) : undefined), [books, id]);

  const initialValues: BookFormValues = useMemo(() => {
    if (editingBook) {
      return {
        title: editingBook.title,
        author: editingBook.author,
        category: editingBook.category,
        edition: editingBook.edition,
        isbn: editingBook.isbn ?? '',
        description: editingBook.description,
        price: editingBook.price,
        originalPrice: editingBook.originalPrice,
        condition: editingBook.condition,
        imageUrl: editingBook.imageUrl,
        sellerName: editingBook.sellerName,
        sellerEmail: editingBook.sellerEmail,
        college: editingBook.college,
        location: editingBook.location,
      };
    }

    return {
      title: '',
      author: '',
      category: 'Computer Science',
      edition: '1st Edition',
      isbn: '',
      description: '',
      price: 20,
      originalPrice: undefined,
      condition: 'Like New',
      imageUrl: STITCH_IMAGES.bookCleanCode,
      sellerName: profile.name,
      sellerEmail: profile.email,
      college: profile.college,
      location: settings.defaultMeetupSpot,
    };
  }, [editingBook, profile, settings.defaultMeetupSpot]);

  const handleSubmit = (values: BookFormValues) => {
    if (editingBook) {
      updateBook(editingBook.id, values);
    } else {
      createBook(values);
    }
    navigate('/my-listings');
  };

  return (
    <div className="max-w-[1160px] mx-auto">
      <BookForm
        key={editingBook?.id ?? 'new-book'}
        initialValues={initialValues}
        submitLabel={editingBook ? 'Save Changes' : 'Publish Listing'}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/my-listings')}
      />
    </div>
  );
};
