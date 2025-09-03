import { elenco } from '../data/elenco';
import PlayerCard from '../components/PlayerCard';

const RosterPage = () => {
  // Agrupar jogadores por categoria
  const categorias = ['Goleiros', 'Defensores', 'Meio-campistas', 'Atacantes', 'Comissão Técnica'];
  
  const jogadoresPorCategoria = categorias.reduce((acc, categoria) => {
    acc[categoria] = elenco.filter(jogador => jogador.categoria === categoria);
    return acc;
  }, {});

  return (
    <div className="bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Título Principal */}
        <h1 className="text-4xl font-bold text-white text-center my-8">
          Nosso Elenco
        </h1>

        {/* Renderizar cada categoria */}
        {categorias.map(categoria => {
          const jogadores = jogadoresPorCategoria[categoria];
          
          if (jogadores.length === 0) return null;

          return (
            <section key={categoria} className="mb-12">
              <h2 className="text-3xl font-bold text-[#F47A20] mb-6">
                {categoria}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
                {jogadores.map(jogador => (
                  <PlayerCard
                    key={jogador.id}
                    nome={jogador.nome}
                    numero={jogador.numero}
                    imagem={jogador.imagem}
                  />
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};

export default RosterPage;