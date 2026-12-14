const ServerPacket = require('./ServerPacket'); 

class SetupGauge {
  constructor(colorCode, duration) {
    this._packet = new ServerPacket();
    this._packet
      .writeC(0x85)
      .writeD(colorCode)
      .writeD(duration);
  }

  getBuffer() {
    return this._packet.getBuffer();
  }
}

module.exports = SetupGauge;