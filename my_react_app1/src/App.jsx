import React from "react";
import SearchBar from "./components/SearchBar.jsx";
import UserList from "./components/UserList.jsx";
import useUserSearch from "./hooks/useUserSearch.js";

function App() {
  const users = [
    // { id: 1, product: "laptop", price: "10000" },
    // { id: 2, product: "phone", price: "20000" },
    // { id: 3, product: "pc", price: "30000" },
    // { id: 4, product: "iph0ne -1", price: "24000" },
    // { id: 5, product: "blueberry", price: "27000" }

    { id: 1, name: "laptop", email: "19000" },
    { id: 2, name: "phone", email: "20000" },
    { id: 3, name: "PC", email: "30000" },
    { id: 4, name: "tab", email: "24000" },
    { id: 5, name: "console", email: "50000" }
  ];

  const { searchTerm, setSearchTerm, filteredUsers } = useUserSearch(users);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product search</h1>

      <SearchBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
      />

      <UserList users={filteredUsers} />
    </div>
  );
}

export default App;