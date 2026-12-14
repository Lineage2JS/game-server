const ServerPacket = require('./ServerPacket'); 

class RestartResponse {
  constructor(isRestartAllowed) {
    this._packet = new ServerPacket();
    this._packet
      .writeC(0x74)
      .writeD(isRestartAllowed ? 0x01 : 0x00);
  }

  getBuffer() {
    return this._packet.getBuffer();
  }
}

module.exports = RestartResponse;