const ServerPacket = require('./ServerPacket'); 

class ShowTutorialMark {
  constructor(markId) {
    this._packet = new ServerPacket();
    this._packet
      .writeC(0xBA)
      .writeD(markId);
  }

  getBuffer() {
    return this._packet.getBuffer();
  }
}

module.exports = ShowTutorialMark;