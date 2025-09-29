export const fetchAuthors = async () => {
  try {
    const response = await fetch(`http://localhost:3002/authors`);
    return await response.json();
  } catch (error) {
    console.log(error);
  }
};

export const fetchBooks = async () => {
  try {
    const response = await fetch(`http://localhost:3002/books`);
    return await response.json();
  } catch (error) {
    console.log(error);
  }
};

export const fetchBookById = async bookId => {
  try {
    const response = await fetch(`http://localhost:3002/books/${bookId}`);
    return await response.json();
  } catch (error) {
    console.log(error);
  }
};
