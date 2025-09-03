const PlayerCard = ({ nome, numero, imagem }) => {
  return (
    <div className="bg-gray-800 rounded-lg shadow-lg p-4 hover:scale-105 transition-transform duration-200">
      <div className="aspect-square mb-3 overflow-hidden rounded-lg bg-gray-700">
        <img
          src={imagem}
          alt={nome}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgdmlld0JveD0iMCAwIDIwMCAyMDAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+CjxyZWN0IHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBmaWxsPSIjMzc0MTUxIi8+CjxjaXJjbGUgY3g9IjEwMCIgY3k9IjgwIiByPSIzMCIgZmlsbD0iIzZCNzI4MCIvPgo8cGF0aCBkPSJNNTAgMTUwQzUwIDEyNS44IDcwLjggMTA1IDk1IDEwNUgxMDVDMTI5LjIgMTA1IDE1MCAxMjUuOCAxNTAgMTUwVjE2MEg1MFYxNTBaIiBmaWxsPSIjNkI3MjgwIi8+Cjwvc3ZnPgo=';
          }}
        />
      </div>
      <div className="text-center">
        {numero && (
          <p className="text-gray-400 text-sm font-medium">#{numero}</p>
        )}
        <h3 className="text-white font-bold text-lg mt-1">{nome}</h3>
      </div>
    </div>
  );
};

export default PlayerCard;