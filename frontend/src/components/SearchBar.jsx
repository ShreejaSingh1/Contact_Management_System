export default function SearchBar({ setSearch }) {
  return (
    <input
      placeholder="Search contacts..."
      onChange={(e) => setSearch(e.target.value)}
    />
  );
}
