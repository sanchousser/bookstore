import './App'
import { Route, Routes } from 'react-router-dom';
import Home from './views/Home';
import AuthorsView from './views/AuthorsView';
import AuthorSubView from './views/AuthorSubView';
import BooksView from './views/BooksView';
import BookDetailsView from './views/BookDetailsView';
import TableView from './views/TableView';
import Error404 from './views/Error404';
import Navigation from './Navigation/Navigation';



export const App = () => {
  return (
  
    <div className='App'>
      <Routes>
        <Route path='/' element={<Navigation />}>
          <Route index element={< Home />} />
          <Route path='/authors' element={< AuthorsView />} />
          <Route path='/authors/:authorId' element={< AuthorSubView />} />
          <Route path='/books' element={< BooksView />} />
          <Route path='/books/:booksId' element={< BookDetailsView />} />
          <Route path='/table' element={< TableView />} />
          <Route path='*' element={< Error404 />} />
        </Route>






      </Routes>
    </div>
  );
};
