const ServerPacket = require('./ServerPacket'); 

class AuthLoginFail {
  constructor(reasonCode) {
    this._packet = new ServerPacket();
    this._packet
      .writeC(0x12)
      .writeC(reasonCode);
  }

  getBuffer() {
    return this._packet.getBuffer();
  }
}

module.exports = AuthLoginFail;