import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import "./App.css";

import Home from "./components/Home";
import RegularFetchBooks from "./components/RegularFetchBooks";
import ReactQueryFetch from "./components/ReactQueryFetch";
import ReactQueryOnClick from "./components/ReactQueryOnClick";
import ReactQueryById from "./components/ReactQueryById";
import ReactQueryPagination from "./components/ReactQueryPagination";
import InfiniteButtonScroll from "./components/InfiniteButtonScroll";
import InfiniteScrollObserver from "./components/InfiniteScrollObserver";
import BooksQueryDemo from "./components/BooksQueryDemo";
import TestDemoPage from "./components/TestDemoPage";
import ReactQueryPaginationTechnologies from "./duplicates/ReactQueryPaginationTechnologies";

function App() {
  return (
    <>
      <BrowserRouter>
        <nav className="navbar">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/test">Test Page</NavLink>

          <NavLink to="/regular-fetch">Regular Fetch</NavLink>
          <NavLink to="/react-query-fetch">React Query Fetch</NavLink>
          <NavLink to="/react-query-click">React Query On Click</NavLink>
          <NavLink to="/react-query-pagination">React Query Pagination</NavLink>
          <NavLink to="/react-query-pagination-dynamic">
            React Query(Dynamic) Pagination
          </NavLink>
          <NavLink to="/infinte-btn-scroll">Infinite Button Scroll</NavLink>
          <NavLink to="/infinte-scrollbar">Infinite Scroll Observer</NavLink>
          <NavLink to="/multiple-fetch">Multiple Fetches</NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/test" element={<TestDemoPage />} />
          <Route path="/regular-fetch" element={<RegularFetchBooks />} />
          <Route path="/react-query-fetch" element={<ReactQueryFetch />} />
          <Route
            path="/react-query-fetch/:movieId"
            element={<ReactQueryById />}
          />
          <Route path="/react-query-click" element={<ReactQueryOnClick />} />
          <Route
            path="/react-query-pagination"
            element={<ReactQueryPagination />}
          />

          <Route
            path="/react-query-pagination-dynamic"
            element={<ReactQueryPaginationTechnologies />}
          />
          <Route
            path="/infinte-btn-scroll"
            element={<InfiniteButtonScroll />}
          />
          <Route
            path="/infinte-scrollbar"
            element={<InfiniteScrollObserver />}
          />
          <Route path="/multiple-fetch" element={<BooksQueryDemo />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
