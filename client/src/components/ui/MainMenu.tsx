interface MainMenuProps {
  onStartGame: () => void;
}

export default function MainMenu({ onStartGame }: MainMenuProps) {
  return (
    <div className="fixed inset-0 bg-gradient-to-b from-[#0a1929] to-[#1a2332] flex items-center justify-center z-40">
      <div className="text-center">
        {/* Logo */}
        <img 
          src="/goalix-logo.png" 
          alt="Goalix" 
          className="w-80 h-80 object-contain mx-auto mb-8 drop-shadow-[0_0_40px_rgba(16,185,129,0.6)]"
        />

        {/* Menu Buttons */}
        <div className="space-y-4">
          <button
            onClick={onStartGame}
            className="w-80 bg-gradient-to-r from-green-600 to-emerald-500 hover:from-green-500 hover:to-emerald-400 text-white font-bold py-4 px-8 rounded-lg text-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-green-500/50"
          >
            PLAY MATCH
          </button>

          <button
            className="w-80 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold py-4 px-8 rounded-lg text-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-blue-500/50"
          >
            PRACTICE
          </button>

          <button
            className="w-80 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-500 hover:to-pink-400 text-white font-bold py-4 px-8 rounded-lg text-2xl transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-purple-500/50"
          >
            SETTINGS
          </button>
        </div>

        {/* Footer */}
        <div className="mt-12 text-gray-400 text-sm">
          <p>Use WASD or Arrow Keys to move • SPACE to shoot • E to pass</p>
          <p className="mt-2">First to 5 goals wins!</p>
        </div>
      </div>
    </div>
  );
}
