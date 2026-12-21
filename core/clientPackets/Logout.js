const ClientPacketNew = require("./ClientPacketNew");
const eventBus = require('./../Events/EventBus');

class Logout extends ClientPacketNew {
  async handle() {
    const player = this.getPlayer();

    eventBus.emit('player:exit', player);
  }
}

module.exports = Logout;