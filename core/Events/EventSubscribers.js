const eventBus = require('./EventBus');
const NpcDeathHandler = require('./../Handlers/NpcDeathHandler');
const NpcRespawnHandler = require('./../Handlers/NpcRespawnHandler');
const NpcDropHandler = require('./../Handlers/NpcDropHandler');
const NpcAttackHandler = require('./../Handlers/NpcAttackHandler');
const PlayerEnterHandler = require('./../Handlers/PlayerEnterHandler');
const PlayerExitHandler = require('./../Handlers/PlayerExitHandler');
const PlayerAttackHandler = require('./../Handlers/PlayerAttackHandler');
const SchedulerTaskCompletedHandler = require('./../Handlers/SchedulerTaskCompletedHandler');

class EventSubscribers {
  subscribe() {
    const npcDeathHandler = new NpcDeathHandler();
    const npcRespawnHandler = new NpcRespawnHandler();
    const npcDropHandler = new NpcDropHandler();
    const npcAttackHandler = new NpcAttackHandler();
    const playerEnterHandler = new PlayerEnterHandler();
    const playerExitHandler = new PlayerExitHandler();
    const playerAttackHandler = new PlayerAttackHandler();
    const schedulerTaskCompletedHandler = new SchedulerTaskCompletedHandler();

    eventBus.on('npc:died', (data) => npcDeathHandler.handle(data));
    eventBus.on('npc:died', (data) => npcDropHandler.handle(data));
    eventBus.on('npc:respawn', (data) => npcRespawnHandler.handle(data));
    eventBus.on('npc:attacked', (data) => npcAttackHandler.handle(data));
    eventBus.on('player:enter', (data) => playerEnterHandler.handle(data));
    eventBus.on('player:exit', (data) => playerExitHandler.handle(data));
    eventBus.on('player:attack', (data) => playerAttackHandler.handle(data));
    eventBus.on('scheduler:task:completed', (data) => schedulerTaskCompletedHandler.handle(data));
  }
}

module.exports = new EventSubscribers();