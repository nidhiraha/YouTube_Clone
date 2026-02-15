
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './App.css';
import Body from './component/Body';
import Head from './component/Head';
import MainContainer from './component/MainContainer';
import WatchPage from './component/WatchPage';
import InfiniteScrolling from './component/InfiniteScrolling';

const appRouter = createBrowserRouter([{
  path:"/",
  element:<Body/>,
  children:[
    {
      path:"/",
      element:<MainContainer/>
    },
    {
       path:"/watch",
      element:<WatchPage/>
    },
    {
        path:"/infiniteScrolling",
        element:<InfiniteScrolling/>
    }
  ]
},
])

function App() {
  return (
    <div>
      <Head/>
      <RouterProvider router={appRouter}/>
    </div>
  );
}

export default App;
