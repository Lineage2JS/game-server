const EventEmitter = require('events');
const ai = require('./../../datapack/ai');
const npcHtmlMessagesManager = require('./NpcHtmlMessagesManager');
const eventBusNew = require('./../Events/EventBusNew');

class AiManager extends EventEmitter {
  constructor() {
    super();

    eventBusNew.on('showPage', ({ talker, htmlFileName }) => {
      const htmlMessage = npcHtmlMessagesManager.getHtmlMessageByFileName(htmlFileName)

      this.emit('showPage', talker, htmlMessage);
    });

    eventBusNew.on('setMemo', ({ talker, memo }) => {
      this.emit('setMemo', talker, memo);
    });

    eventBusNew.on('showQuestionMark', ({ talker, questionMarkId }) => {
      this.emit('showQuestionMark', talker, questionMarkId);
    });

    eventBusNew.on('showRadar', ({ talker, x, y, z }) => {
      this.emit('showRadar', talker, x, y, z);
    });

    eventBusNew.on('soundEffect', ({ talker, soundName }) => {
      this.emit('soundEffect', talker, soundName);
    });

    eventBusNew.on('giveItem', ({ talker, itemName, itemCount }) => {
      this.emit('giveItem', talker, itemName, itemCount);
    });
    
    eventBusNew.on('deleteItem', ({ talker, itemName, itemCount }) => {
      this.emit('deleteItem', talker, itemName, itemCount);
    });

    eventBusNew.on('sell', ({ talker, sellList, shopName, fnBuy }) => {
      this.emit('sell', talker, sellList, shopName, fnBuy);
    });

    eventBusNew.on('showSkillList', ({ talker }) => {
      this.emit('showSkillList', talker);
    });

    eventBusNew.on('teleport', ({ talker, position }) => {
      this.emit('teleport', talker, position);
    });
  }

  onTalkSelect(aiName, talker) {
    const carl = new ai.Carl();

    carl.onTalkSelected(talker);
  }

  menuSelect(aiName, talker, ask, reply) {
    ai[aiName].onMenuSelected(talker, ask, reply);
  }

  onAttacked(npc, aiName, attacker) {
    if (aiName === 'Elpy') {
      const elpy = new ai.Elpy(npc);

      elpy.onAttacked(attacker);
    }
  }

  onLearnSkill(aiName, talker) { // scriptName?
    const minx = new ai.Minx();

    minx.onLearnSkillRequested(talker);
  }
}

module.exports = new AiManager();