import { useState } from "react";

export default function Search() {
  const [search, setSearch] = useState("");
  const [name, setName] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();

    const data = new FormData(e.currentTarget);
    console.log(Object.fromEntries(data));

    e.currentTarget.reset();
  };

  const onAction = (formData) => {
    // console.log(Object.fromEntries(formData));
    console.log(search, name);
    setSearch("");
    setName("");
  };

  return (
    <form
      // onSubmit={onSubmit}
      action={onAction}
    >
      <input
        type="text"
        name="search"
        placeholder="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <input
        type="text"
        name="name"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Search</button>
    </form>
  );
}
