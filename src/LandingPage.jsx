import React, { useState } from 'react';
import {
  Search,
  MapPin,
  Star,
  Shield,
  CheckCircle,
  Clock,
  Wrench,
  Briefcase,
  Key,
  Zap,
  User,
  Mail,
  Lock,
  LogIn,
  UserPlus,
  X,
} from 'lucide-react';

// Categorías para la grilla
const categories = [
  {
    label: 'Gasfitería',
    icon: <Wrench />,
    color: 'bg-blue-50 text-blue-700',
  },
  {
    label: 'Cerrajería',
    icon: <Key />,
    color: 'bg-orange-50 text-orange-700',
  },
  {
    label: 'Abogados',
    icon: <Briefcase />,
    color: 'bg-indigo-50 text-indigo-700',
  },
  {
    label: 'Electricistas',
    icon: <Zap />,
    color: 'bg-yellow-50 text-yellow-700',
  },
];

// Profesionales destacados (mock)
const featuredPros = [
  {
    id: 1,
    name: 'María Pérez',
    title: 'Abogada Laboral',
    rating: 4.9,
    reviews: 128,
    verified: true,
    price: 'Desde $35.000 / consulta',
    image:
      'https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&dpr=2',
  },
  {
    id: 2,
    name: 'Juan Soto',
    title: 'Gasfíter Certificado SEC',
    rating: 4.8,
    reviews: 92,
    verified: true,
    price: 'Urgencias desde $25.000',
    image:
      'https://images.pexels.com/photos/845434/pexels-photo-845434.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&dpr=2',
  },
  {
    id: 3,
    name: 'Carolina Díaz',
    title: 'Técnica en Electricidad Domiciliaria',
    rating: 4.7,
    reviews: 76,
    verified: false,
    price: 'Visita técnica $15.000',
    image:
      'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=160&h=160&dpr=2',
  },
];

const LandingPage = () => {
  // estados de búsqueda
  const [searchTerm, setSearchTerm] = useState('');
  const [location, setLocation] = useState('');

  // estados para el modal de autenticación
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login'); // 'login' o 'register'

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">

      {/* --- HEADER --- */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="bg-blue-900 p-2 rounded-lg">
              <Shield className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-bold text-blue-900 tracking-tight">
              ServiciosYa
            </span>
          </div>
          <nav className="hidden md:flex gap-6 items-center">
            <a href="#como-funciona" className="text-gray-600 hover:text-blue-900 font-medium">
              Cómo funciona
            </a>
            <a href="#servicios" className="text-gray-600 hover:text-blue-900 font-medium">
              Servicios
            </a>
            <a href="#funciones" className="text-gray-600 hover:text-blue-900 font-medium">
              Funciones
            </a>
            <a href="#soy-profesional" className="text-blue-900 font-bold hover:underline">
              Soy Profesional
            </a>
            <button
              onClick={() => openAuthModal('login')}
              className="bg-blue-900 text-white px-5 py-2 rounded-full font-semibold hover:bg-blue-800 transition"
            >
              Ingresar
            </button>
          </nav>
        </div>
      </header>

      {/* --- HERO --- */}
      <section className="relative bg-blue-900 py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>

        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
            Expertos de Confianza <br /> para tus Problemas Reales
          </h1>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
            Conectamos tus necesidades con abogados, gasfíters y técnicos
            verificados en tu zona. Sin riesgos, pago seguro.
          </p>

          {/* BUSCADOR */}
          <div className="bg-white p-2 rounded-lg shadow-2xl max-w-4xl mx-auto flex flex-col md:flex-row gap-2">
            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-md border border-gray-200">
              <Search className="text-gray-400 w-5 h-5 mr-3" />
              <input
                type="text"
                placeholder="¿Qué servicio necesitas?"
                className="w-full py-4 bg-transparent outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            <div className="flex-1 flex items-center px-4 bg-gray-50 rounded-md border border-gray-200">
              <MapPin className="text-gray-400 w-5 h-5 mr-3" />
              <input
                type="text"
                placeholder="Ciudad o comuna"
                className="w-full py-4 bg-transparent outline-none"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
              />
            </div>

            <button className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-8 rounded-md transition duration-300 text-lg shadow-lg">
              Buscar Ahora
            </button>
          </div>
        </div>
      </section>

      {/* --- BARRA DE CONFIANZA --- */}
      <section className="bg-gray-100 border-b border-gray-200 py-4">
        <div className="container mx-auto px-4 flex justify-center items-center gap-8 opacity-70 grayscale">
          <div className="flex items-center gap-2"><Shield className="w-5 h-5"/> Pago en Garantía (Escrow)</div>
          <div className="flex items-center gap-2"><CheckCircle className="w-5 h-5"/> Identidad Verificada</div>
          <div className="flex items-center gap-2"><Star className="w-5 h-5"/> Reseñas Reales</div>
        </div>
      </section>

      {/* --- CATEGORÍAS --- */}
      <section id="servicios" className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-10">Explora nuestros servicios</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <div key={idx} className="flex flex-col items-center p-6 rounded-xl border hover:shadow-lg transition">
                <div className={`p-4 rounded-full mb-4 ${cat.color}`}>
                  {React.cloneElement(cat.icon, { size: 32 })}
                </div>
                <h3 className="font-semibold text-lg">{cat.label}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- PROFESIONALES DESTACADOS --- */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Profesionales Recomendados</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPros.map((pro) => (
              <div key={pro.id} className="bg-white rounded-xl shadow-md hover:shadow-xl border overflow-hidden">
                <div className="p-6 flex items-start gap-4">
                  <img src={pro.image} alt={pro.name} className="w-16 h-16 rounded-full border"/>
                  <div>
                    <h3 className="font-bold text-xl flex items-center gap-1">
                      {pro.name}
                      {pro.verified && <CheckCircle className="w-4 h-4 text-blue-500" />}
                    </h3>
                    <p className="text-sm text-gray-500">{pro.title}</p>
                    <div className="flex items-center gap-1 mt-1 text-yellow-500">
                      <Star className="w-4 h-4"/>
                      <span className="text-gray-900 font-bold">{pro.rating}</span>
                      <span className="text-gray-400 text-sm">({pro.reviews})</span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-4 flex justify-between text-sm text-gray-600">
                  <span className="bg-gray-100 px-3 py-1 rounded">{pro.price}</span>
                  <span className="flex items-center"><Clock className="w-4 h-4 mr-1"/> Hoy</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- CÓMO FUNCIONA --- */}
      <section id="como-funciona" className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-12">Contratar servicios nunca fue tan seguro</h2>

          <div className="grid md:grid-cols-3 gap-12">
            <div>
              <div className="bg-blue-800 p-6 rounded-full mb-6 inline-block">
                <Search className="w-10 h-10 text-orange-400"/>
              </div>
              <h3 className="text-xl font-bold mb-2">1. Busca y Compara</h3>
              <p className="text-blue-200">Filtra por precio y reseñas verificadas.</p>
            </div>

            <div>
              <div className="bg-blue-800 p-6 rounded-full mb-6 inline-block">
                <Shield className="w-10 h-10 text-orange-400"/>
              </div>
              <h3 className="text-xl font-bold mb-2">2. Reserva con Escrow</h3>
              <p className="text-blue-200">Pagas seguro. El dinero se libera al finalizar.</p>
            </div>

            <div>
              <div className="bg-blue-800 p-6 rounded-full mb-6 inline-block">
                <CheckCircle className="w-10 h-10 text-orange-400"/>
              </div>
              <h3 className="text-xl font-bold mb-2">3. Confirma el Servicio</h3>
              <p className="text-blue-200">Apruebas el trabajo y se libera el pago.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FUNCIONES CRÍTICAS (Mockup Visual) --- */}
      <section id="funciones" className="py-20 bg-white border-t border-gray-200">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">
            <span className="bg-blue-100 text-blue-900 px-2 rounded-md mr-1">Funciones</span>
            Críticas del Servicio (Mockup Visual)
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            {/* Perfil Verificado */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-md border">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <CheckCircle className="text-blue-600 w-6 h-6"/>
                Perfil Profesional Verificado
              </h3>

              <div className="bg-white p-4 rounded-lg shadow border">
                <div className="flex items-center gap-4 mb-4">
                  <img
                    src="https://images.pexels.com/photos/3756679/pexels-photo-3756679.jpeg?auto=compress&cs=tinysrgb&w=80&h=80"
                    className="w-16 h-16 rounded-full border"
                  />
                  <div>
                    <p className="font-bold flex items-center gap-1">
                      Ana Gutiérrez <CheckCircle className="text-blue-500 w-4 h-4"/>
                    </p>
                    <p className="text-sm text-gray-500">Abogada Civil</p>
                    <p className="text-xs text-gray-400">Licencia N° 458921-C</p>
                  </div>
                </div>

                <p className="font-semibold text-sm mb-2">Disponibilidad</p>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-green-100 text-green-800 py-1 rounded">Hoy</div>
                  <div className="bg-green-50 text-green-600 py-1 rounded">Mañana</div>
                  <div className="bg-red-50 text-red-600 py-1 rounded">Viernes</div>
                </div>

                <p className="font-semibold mt-4 text-sm">Portafolio:</p>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  <img
                    src="https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=200"
                    className="rounded"
                  />
                  <img
                    src="https://images.pexels.com/photos/3760064/pexels-photo-3760064.jpeg?auto=compress&cs=tinysrgb&w=200"
                    className="rounded"
                  />
                </div>
              </div>
            </div>

            {/* Cotización dinámica */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-md border">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Zap className="text-orange-500 w-6 h-6"/>
                Sistema de Cotización Dinámica
              </h3>

              <div className="bg-white p-4 rounded-lg shadow border space-y-4">
                <textarea
                  disabled
                  className="w-full p-2 border rounded bg-gray-100 text-sm"
                  placeholder="Describe tu problema..."
                ></textarea>

                <div className="border-2 border-dashed rounded-lg p-4 text-center bg-gray-100 text-gray-500 text-sm">
                  Zona de carga simulada
                </div>

                <div className="p-3 bg-blue-50 rounded-lg text-sm">
                  <p className="font-semibold text-blue-900">Rango estimado:</p>
                  <p className="text-blue-700">CLP $25.000 – $45.000</p>
                </div>
              </div>
            </div>

            {/* Chat seguro */}
            <div className="bg-gray-50 p-6 rounded-xl shadow-md border">
              <h3 className="text-xl font-bold mb-4">💬 Chat Seguro Integrado</h3>

              <div className="bg-white rounded-lg shadow p-4 border">
                <div className="mb-3">
                  <p className="text-xs text-gray-400 mb-1">Tú</p>
                  <div className="bg-blue-100 text-blue-900 p-2 rounded-lg text-sm w-fit">
                    Hola, necesito reparar una fuga.
                  </div>
                </div>

                <div className="mb-3 text-right">
                  <p className="text-xs text-gray-400 mb-1">Profesional</p>
                  <div className="bg-gray-200 text-gray-800 p-2 rounded-lg text-sm inline-block">
                    Puedo hoy a las 16:00.
                  </div>
                </div>

                <input
                  disabled
                  className="w-full border p-2 bg-gray-100 text-sm rounded"
                  placeholder="Escribe un mensaje..."
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* --- SOY PROFESIONAL / ONBOARDING --- */}
      <section id="soy-profesional" className="py-20 bg-gray-50 border-t border-gray-200">
        <div className="container mx-auto px-4">

          <h2 className="text-3xl font-bold text-center mb-8">
            Únete como Profesional
          </h2>

          <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
            Verifica tu identidad, sube tu licencia profesional y comienza a recibir solicitudes de clientes reales en tu zona.
          </p>

          <div className="grid md:grid-cols-4 gap-8">

            {/* Paso 1 */}
            <div className="bg-white shadow p-6 rounded-xl border text-center">
              <CheckCircle className="text-blue-600 mx-auto w-10 h-10 mb-4"/>
              <h3 className="font-bold text-lg mb-2">1. Verifica tu Identidad</h3>
              <p className="text-gray-600 text-sm">
                Sube tu documento para obtener la insignia verificada.
              </p>
            </div>

            {/* Paso 2 */}
            <div className="bg-white shadow p-6 rounded-xl border text-center">
              <Briefcase className="text-indigo-600 mx-auto w-10 h-10 mb-4"/>
              <h3 className="font-bold text-lg mb-2">2. Registra tu Licencia</h3>
              <p className="text-gray-600 text-sm">
                Ingresa tu matrícula profesional o certificado SEC.
              </p>
            </div>

            {/* Paso 3 */}
            <div className="bg-white shadow p-6 rounded-xl border text-center">
              <Zap className="text-yellow-600 mx-auto w-10 h-10 mb-4"/>
              <h3 className="font-bold text-lg mb-2">3. Define tus Servicios</h3>
              <p className="text-gray-600 text-sm">
                Configura tus especialidades y precios estimados.
              </p>
            </div>

            {/* Paso 4 */}
            <div className="bg-white shadow p-6 rounded-xl border text-center">
              <Clock className="text-green-600 mx-auto w-10 h-10 mb-4"/>
              <h3 className="font-bold text-lg mb-2">4. Configura tu Agenda</h3>
              <p className="text-gray-600 text-sm">
                Establece tus horarios disponibles.
              </p>
            </div>
          </div>

          <div className="text-center mt-12">
            <button
              onClick={() => openAuthModal('register')}
              className="bg-blue-900 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              Comenzar Registro
            </button>
          </div>

          <p className="text-center text-xs text-gray-400 mt-4">
            *Este módulo es solo un mockup visual para la demostración.
          </p>

        </div>
      </section>

      {/* --- MODAL LOGIN / REGISTRO (SOLO FRONT) --- */}
      {isAuthModalOpen && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4 relative">
            {/* Cerrar */}
            <button
              onClick={closeAuthModal}
              className="absolute top-3 right-3 p-1 rounded-full hover:bg-gray-100"
            >
              <X className="w-5 h-5 text-gray-500" />
            </button>

            {/* Tabs */}
            <div className="flex border-b">
              <button
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 ${
                  authMode === 'login'
                    ? 'border-b-2 border-blue-900 text-blue-900'
                    : 'text-gray-500'
                }`}
              >
                <LogIn className="w-4 h-4" />
                Iniciar sesión
              </button>
              <button
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-3 text-sm font-semibold flex items-center justify-center gap-2 ${
                  authMode === 'register'
                    ? 'border-b-2 border-blue-900 text-blue-900'
                    : 'text-gray-500'
                }`}
              >
                <UserPlus className="w-4 h-4" />
                Crear cuenta
              </button>
            </div>

            {/* Contenido */}
            <div className="p-6 space-y-4">
              {authMode === 'login' ? (
                <>
                  <h3 className="text-xl font-bold mb-2">Bienvenido de vuelta</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Ingresa a tu cuenta para gestionar tus reservas y servicios.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium flex items-center gap-1 mb-1">
                        <Mail className="w-4 h-4" /> Correo electrónico
                      </label>
                      <input
                        type="email"
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="nombre@correo.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium flex items-center gap-1 mb-1">
                        <Lock className="w-4 h-4" /> Contraseña
                      </label>
                      <input
                        type="password"
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="••••••••"
                      />
                    </div>
                  </div>

                  <button
                    className="w-full mt-4 bg-blue-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-800 transition"
                    type="button"
                  >
                    Ingresar (mock)
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    Esta vista es solo demostrativa. No envía datos reales.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="text-xl font-bold mb-2">Crea tu cuenta</h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Regístrate como cliente o profesional para comenzar a usar la plataforma.
                  </p>

                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium flex items-center gap-1 mb-1">
                        <User className="w-4 h-4" /> Nombre completo
                      </label>
                      <input
                        type="text"
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="Ej: Ana Gutiérrez"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium flex items-center gap-1 mb-1">
                        <Mail className="w-4 h-4" /> Correo electrónico
                      </label>
                      <input
                        type="email"
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="nombre@correo.com"
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium flex items-center gap-1 mb-1">
                        <Lock className="w-4 h-4" /> Contraseña
                      </label>
                      <input
                        type="password"
                        className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
                        placeholder="Crea una contraseña"
                      />
                    </div>
                  </div>

                  <button
                    className="w-full mt-4 bg-blue-900 text-white py-2.5 rounded-lg text-sm font-semibold hover:bg-blue-800 transition"
                    type="button"
                  >
                    Crear cuenta (mock)
                  </button>

                  <p className="text-xs text-gray-400 text-center">
                    Esta vista es solo demostrativa. No se almacenan datos reales.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- FOOTER --- */}
      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 ServiciosYA. Todos los derechos reservados.</p>
        </div>
      </footer>

    </div>
  );
};

export default LandingPage;
