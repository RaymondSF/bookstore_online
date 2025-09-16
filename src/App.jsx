
import { useState, useEffect } from 'react'
import { AgGridReact } from 'ag-grid-react';
import { AllCommunityModule, ModuleRegistry } from 'ag-grid-community'; 
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import AddBook from './AddBook';
import './App.css'

ModuleRegistry.registerModules([AllCommunityModule]);

function App() {
  const [books, setBooks] = useState([]);

  const [colDefs] = useState([
    {field: 'title', sortable: true, filter:true},
    {field: 'author', sortable: true, filter:true},
    {field: 'year', sortable: true, filter:true},
    {field: 'isbn', sortable: true, filter:true},
    {field: 'price', sortable: true, filter:true},
  {
   headerName: '',
      field: 'id',
      width: 90,
      cellRenderer: (params) => (
        <IconButton onClick={() => deleteBook(params.value)} size="small" color="error">
          <DeleteIcon />
        </IconButton>
      ),
    },
  ]);

  useEffect (() => {
    fetchBooks();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchBooks = () => {
    fetch(`https://bookstore-a66f5-default-rtdb.europe-west1.firebasedatabase.app/books.json`)
    .then(response => response.json())
    .then(addKeys)
    .catch((err) => console.error(err));
  };

  const addKeys = (data) => {
    const keys = Object.keys(data);
    const valueKeys = Object.values(data).map((item, index) => 
    Object.defineProperty(item, 'id', {value: keys[index]}));
    setBooks(valueKeys);
  }

  const addBook = (newBook) => {
    fetch('https://bookstore-a66f5-default-rtdb.europe-west1.firebasedatabase.app/books.json',{
      method: 'POST',
      body: JSON.stringify(newBook)
    })
    // eslint-disable-next-line no-unused-vars
    .then(response => fetchBooks())
    .catch(err => console.error(err))
  }

    const deleteBook =(id) => {
      fetch(`https://bookstore-a66f5-default-rtdb.europe-west1.firebasedatabase.app/books/${id}.json`,{
      method:'DELETE'
      })
      .then(fetchBooks)
      .catch((err) => console.error(err));
    }

  return (
      <>
        <AppBar position="static">
          <Toolbar>
            <Typography variant="h5">Bookstore</Typography>
          </Toolbar>
        </AppBar>
        <AddBook addBook={addBook} />
        <div style={{ height: 400, width: 1100 }}>
          <AgGridReact rowData={books} columnDefs={colDefs} />
        </div>
      </>
  );
}

export default App;
