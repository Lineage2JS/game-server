const ClientPacketNew = require("./ClientPacketNew");
const eventBus = require('./../Events/EventBus');

class EnterWorld extends ClientPacketNew {
  async handle() {
    const player = this.getPlayer();

    eventBus.emit('player:enter', player);
  }
}

module.exports = EnterWorld;