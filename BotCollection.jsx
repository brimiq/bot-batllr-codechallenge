import React from 'react'
import BotCard from './BotCard'

function BotCollection({ bots, addToArmy }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {bots.map((bot) => (
        <BotCard key={bot.id} bot={bot} handleClick={() => addToArmy(bot)} />
      ))}
    </div>
  )
}

export default BotCollection
