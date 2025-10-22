import React from 'react'
import BotCard from './BotCard'

function YourBotArmy({ army, removeFromArmy, deleteBot }) {
  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Your Bot Army</h2>
      {army.length === 0 ? (
        <p className="text-gray-400">No bots enlisted yet.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {army.map((bot) => (
            <BotCard
              key={bot.id}
              bot={bot}
              handleClick={() => removeFromArmy(bot.id)}
              handleDelete={() => deleteBot(bot.id)}
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default YourBotArmy
