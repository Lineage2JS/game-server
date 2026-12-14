const ServerPacket = require('./ServerPacket'); 

class ShowMiniMap {
  constructor(mapItemId) {
    this._packet = new ServerPacket();
    this._packet
      .writeC(0xB6)
      .writeD(mapItemId);
  }

  getBuffer() {
    return this._packet.getBuffer();
  }
}

module.exports = ShowMiniMap;