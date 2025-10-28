import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css'
import Contacts from './pages/Contacts';
import About from './pages/About';
import Main from './pages/Main';
import NotFound from './pages/NotFound';
import RegLog from './pages/RegLog';
// import { useEffect, useRef } from 'react';
// import { FetchApi } from './FetchApi/FetchApi';


// function App() {
//   const ref = useRef("Текст");

//   function exclMark(text) {
//     return (
//       <div>
//         <p>{text}</p>
//       </div>
//     );
//   }

//   function handleRef() {
//     ref.current += '!';
//     console.log(ref.current);
//   }

//   return (
//     <div>
//       <button onClick={handleRef}>Нажать {ref.current}</button>
//       {exclMark(ref.current)}
//     </div>
//   );

// }


// function App() {
//   const inputRef = useRef();


//   useEffect(() => {
//     if (inputRef.current) {
//       inputRef.current.focus();
//     }
//   }, []); 

//   function handleRef() {
//     if (inputRef.current) {
//       inputRef.current.value = '';
//       inputRef.current.focus();
//     }
//   }
//   return (

//     <div>
//       <input ref={inputRef} />
//       <button onClick={handleRef}>Очистить и установить фокус</button>
//     </div>
//   );
// }

function App() {
  return (
    <BrowserRouter>

      <Routes>
        <Route path="/" element={<Main />}>
          <Route index element={<div>No page is selected</div>} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="about" element={<About />} />
          <Route path="reg_log" element={<RegLog />} />
          <Route path="product/:id" element={<div>No page is selected</div>} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// 1. 