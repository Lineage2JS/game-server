const ServerPacket = require('./ServerPacket'); 

class StopMove {
  constructor(objectId, x, y, z, heading) {
    this._packet = new ServerPacket();
    this._packet
      .writeC(0x59)
      .writeD(objectId)
      .writeD(x)
      .writeD(y)
      .writeD(z)
      .writeD(heading);
  }

  getBuffer() {
    return this._packet.getBuffer();
  }
}

module.exports = StopMove;