
/*
From Uiverse.io by Bodyhc - https://uiverse.io/Bodyhc/afraid-eel-42
MIT License, Copyright (c) Bodyhc (Abdullah Soliman)
*/

import React from "react";
import style from "./SearchBar.module.css";

const SearchBar = ({ value, onChange, onSearch }) => {

  const handleSubmit = (event) => {
    event.preventDefault();
    onSearch();
  };

  return (
    <form
      className={style.search}
      onSubmit={handleSubmit}
    >
      <input
        type="text"
        placeholder="Search by resume filename..."
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />

      <button type="submit">
        Go
      </button>
    </form>
  );
};

export default SearchBar;
