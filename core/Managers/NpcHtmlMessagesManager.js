const fs = require('fs');
const path = require('path');

class NpcHtmlMessagesManager {
  constructor() {
    this._htmlMessages = {};
  }

  enable() {
    const htmlDir = path.join(process.cwd(), 'datapack/html/npc');

    fs.readdirSync(htmlDir).forEach(file => {
      this._htmlMessages[file] = fs.readFileSync(path.join(htmlDir, file), 'utf8');
    });
  }

  getHtmlMessageByFileName(fileName) {
    return this._htmlMessages[fileName];
  }
}

module.exports = new NpcHtmlMessagesManager();