const LinksPage = () => {
  const links = [
    {
      title: "Canal no YouTube",
      url: "https://youtube.com/@galaticosfcoficial",
      icon: "🎥"
    },
    {
      title: "Perfil no Instagram", 
      url: "https://instagram.com/galaticosfcoficial",
      icon: "📸"
    },
    {
      title: "Contato para Comprar Camisas",
      url: "https://wa.me/5511999999999",
      icon: "👕"
    }
  ];

  return (
    <div className="bg-gray-900 min-h-screen flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <img 
            src="/logo.png" 
            alt="Galáticos FC" 
            className="h-24 w-auto mx-auto mb-4"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <div 
            className="text-white text-3xl font-bold hidden"
            style={{ display: 'none' }}
          >
            Galáticos FC
          </div>
          <p className="text-gray-300 text-lg mt-2">
            Conecte-se conosco
          </p>
        </div>

        {/* Lista de Links */}
        <div className="space-y-4">
          {links.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#F47A20] hover:bg-orange-600 text-white font-bold py-4 px-6 rounded-lg text-center transition-colors duration-200 shadow-lg"
            >
              <span className="text-xl mr-3">{link.icon}</span>
              {link.title}
            </a>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-8">
          <p className="text-gray-400 text-sm">
            © 2025 Galáticos FC - Time Amador
          </p>
        </div>
      </div>
    </div>
  );
};

export default LinksPage;