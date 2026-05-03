import './index.css'

const features = [
  {
    icon: '⚡',
    title: '安裝即上手',
    description: '從環境设置到第一個 AI 指令，只需 5 分鐘'
  },
  {
    icon: '🎯',
    title: 'Prompt 設計',
    description: '學習如何寫出有效的提示詞，大幅提昇 AI 输出品質'
  },
  {
    icon: '🧠',
    title: 'AI 記憶系統',
    description: '讓 AI 記住你的偏好設定，每次對話都更精準'
  },
  {
    icon: '🔒',
    title: '資安意識',
    description: '正確處理敏感資料，確保公司資訊安全'
  }
]

function App() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="min-h-screen flex flex-col items-center justify-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-transparent to-blue-900/20"></div>
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>

        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent animate-gradient">
            AI 概論初級班
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
            用 AI 工具提升每個人的工作效率
          </p>
          <button className="px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full font-semibold text-lg hover:scale-105 transition-transform duration-300 opacity-0 animate-fade-in-up" style={{ animationDelay: '0.4s', animationFillMode: 'forwards' }}>
            開始學習
          </button>
        </div>
      </section>

      {/* About Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-8 text-purple-400">關於這堂課</h2>
          <p className="text-xl text-gray-300 leading-relaxed">
            這是一堂專为公司每個人設計的 AI 工具課程。無論你是業務、行銷、財務還是工程師，都能學會使用 AI 工具來提升工作效率。我們相信，<span className="text-purple-400">AI 不是取代人類，而是讓人類更強大</span>。
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="min-h-screen flex items-center justify-center px-4 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center text-purple-400">課程亮點</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm p-8 rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="text-5xl mb-4">{feature.icon}</div>
                <h3 className="text-2xl font-bold mb-4 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center border-t border-gray-800">
        <p className="text-gray-500">
          Powered by Claude Code — 從零到上線只花了 10 分鐘
        </p>
      </footer>
    </div>
  )
}

export default App