import React from 'react'

function BotCard({ bot, handleClick, handleDelete }) {
  return (
    <div
      onClick={handleClick}
      className="bg-gray-800 rounded-2xl p-4 shadow-lg hover:shadow-2xl transition cursor-pointer relative"
    >
      <img
        src={bot.avatar_url}
        alt={bot.name}
        className="w-full rounded-xl mb-3"
      />
      <h3 className="text-xl font-bold">{bot.name}</h3>
      <p className="text-gray-400 text-sm mb-2">{bot.bot_class}</p>
      <div className="flex justify-between text-sm">
        <span>❤️ {bot.health}</span>
        <span>⚔️ {bot.damage}</span>
        <span>🛡️ {bot.armor}</span>
      </div>

      {handleDelete && (
        <button
          onClick={(e) => {
            e.stopPropagation()
            handleDelete(bot.id)
          }}
          className="absolute top-2 right-2 bg-red-500 hover:bg-red-600 text-white text-xs px-2 py-1 rounded"
        >
          ✖
        </button>
      )}
    </div>
  )
}

export default BotCard
