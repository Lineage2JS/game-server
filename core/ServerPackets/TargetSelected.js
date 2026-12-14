const ServerPacket = require('./ServerPacket'); 

class TargetSelected {
  constructor(objectId, levelDiff) {
    this._packet = new ServerPacket();
    this._packet
      .writeC(0xBF)
      .writeD(objectId)
      .writeH(levelDiff);
  }

  getBuffer() {
    return this._packet.getBuffer();
  }
}

module.exports = TargetSelected;