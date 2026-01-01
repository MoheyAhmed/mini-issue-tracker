import { Routes, Route, Link, createBrowserRouter, RouterProvider } from 'react-router-dom';
import IssuesPage from './pages/IssuesPage';
import IssueDetailsPage from './pages/IssueDetailsPage';
import NewIssuePage from './pages/NewIssuePage';
import Layout from './components/Layout';


const routers = createBrowserRouter([
  {path : '' , element : <Layout/> , children : [
    {index : true , element : <IssuesPage/>},
    {path : 'issues/:id' , element : <IssueDetailsPage/>},
    {path : 'new' , element : <NewIssuePage/>},
  ]}
])

export default function App() {
  

  return (
    <RouterProvider router={routers}/>   
  );
}
