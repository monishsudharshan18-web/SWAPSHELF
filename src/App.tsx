import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SwapShelfProvider } from './context/SwapShelfContext';
import { AppLayout } from './components/layout/AppLayout';
import { Dashboard } from './pages/Dashboard';
import { ExploreBooks } from './pages/ExploreBooks';
import { BookDetails } from './pages/BookDetails';
import { AddBook } from './pages/AddBook';
import { MyListings } from './pages/MyListings';
import { Favorites } from './pages/Favorites';
import { MyExchanges } from './pages/MyExchanges';
import { Profile } from './pages/Profile';
import { Settings } from './pages/Settings';
import { NotFound } from './pages/NotFound';

export default function App() {
  return (
    <SwapShelfProvider>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/explore" element={<ExploreBooks />} />
            <Route path="/books/:id" element={<BookDetails />} />
            <Route path="/add-book" element={<AddBook />} />
            <Route path="/edit-book/:id" element={<AddBook />} />
            <Route path="/my-listings" element={<MyListings />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/exchanges" element={<MyExchanges />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </SwapShelfProvider>
  );
}
