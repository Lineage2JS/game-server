const npcEventBus = require('./../../core/Events/NpcEventBus');
const eventBusNew = require('./../../core/Events/EventBusNew');

class DefaultNpc {
  constructor() {
    this.npcEventBus = npcEventBus;
    this.eventBusNew = eventBusNew;
  }

  onTalkSelected(talker) {
    this.showPage(talker, 'noquest.htm');
  }

  showPage(talker, htmlFileName) {
    this.npcEventBus.emit('showPage', talker, htmlFileName);
  }

  setMemo(talker, memo) {
    this.npcEventBus.emit('setMemo', talker, memo);
  }

  haveMemo(talker, memo) {
    const quests = talker.getQuests();
    const quest = quests.find(quest => quest.id === memo);

    if (quest) {
      return 1;
    } else {
      return 0;
    }
  }

  ownItemCount(talker, itemName) {
    const items = talker.getItems();
    const item = items.find(item => item.getName() === itemName);
    
    if (item) {
      return item.getCount();
    } else {
      return 0;
    }
  }

  getOneTimeQuestFlag(talker, questId) {
    const quests = talker.getQuests();
    const quest = quests.find(quest => quest.id === questId);

    if (quest && quest.isCompleted) {
      return 1;
    } else {
      return 0;
    }
  }

  showQuestionMark(talker, questionMarkId) {
    this.npcEventBus.emit('showQuestionMark', talker, questionMarkId);
  }

  showRadar(talker, x, y, z) {
    this.npcEventBus.emit('showRadar', talker, x, y, z);
  }

  soundEffect(talker, soundName) {
    this.npcEventBus.emit('soundEffect', talker, soundName);
  }

  giveItem(talker, itemName, itemCount) {
    this.npcEventBus.emit('giveItem', talker, itemName, itemCount);
  }

  deleteItem(talker, itemName, itemCount) {
    this.npcEventBus.emit('deleteItem', talker, itemName, itemCount);
  }

  sell(talker, sellList, shopName, fnBuy) {
    this.npcEventBus.emit('sell', talker, sellList, shopName, fnBuy);
  }

  addFleeDesire(attacker) {    
    this._npc.changeState('idle');
    // fix
    const positions = this._npc._getRandomPos(this._npc.coordinates);

    let path = {
      target: {
        x: positions[0],
        y: positions[1],
        z: -3115
      },
      origin: {
        x: this._npc.x,
        y: this._npc.y,
        z: this._npc.z
      }
    }

    this._npc.action = 'patrol';
    this._npc.changeState('move', path);

    console.log(this._npc);
    //
  }

  showSkillList(talker) {
    this.npcEventBus.emit('showSkillList', talker);
  }

  talkSelect(talker) {
    this.onTalkSelected(talker);
  }

  menuSelect(talker, ask, reply) {
    this.onMenuSelected(talker, ask, reply);
  }

  talk(talker) {
    if (this.onTalked) {
      this.onTalked(talker);
    }
  }

  teleportRequest(talker) {
    if (this.onTeleportRequested) {
      this.onTeleportRequested(talker);
    }
  }

  teleport(talker, position) {
    this.eventBusNew.emit('teleport', { talker, position });
  }
}

module.exports = DefaultNpc;