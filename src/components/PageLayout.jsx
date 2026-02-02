const Page = ({ title, desc, future, children }) => (
  <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 p-8">
    <h1 className="text-3xl font-bold mb-2">{title}</h1>
    <p className="text-gray-600 mb-8">{desc}</p>

    <div className="bg-white rounded-xl shadow-lg p-8 max-w-xl mb-10">
      {children}
    </div>

    <div className="bg-white rounded-xl shadow-lg p-8 max-w-3xl">
      <h2 className="text-xl font-bold mb-4">🔮 Future Enhancements</h2>
      <ul className="space-y-2 text-gray-600">
        {future.map((f, i) => (
          <li key={i}>✔ {f}</li>
        ))}
      </ul>
    </div>
  </div>
);

const Input = ({ placeholder, value, onChange, onClick }) => (
  <>
    <input
      type="number"
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full border rounded-lg p-3 mb-4 focus:ring-2 focus:ring-green-500"
    />
    <button
      onClick={onClick}
      className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition"
    >
      Calculate & Save
    </button>
  </>
);

export { Page, Input };
