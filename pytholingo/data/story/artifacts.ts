/** Артефакты за кризисные checkpoint (каждые 10 ур., кроме саг 50/100/150) */

export interface StoryArtifact {
  id: string;
  checkpointLevel: number;
  name: string;
  description: string;
  icon: string;
}

export const STORY_ARTIFACTS: StoryArtifact[] = [
  { id: "artifact_log_shard", checkpointLevel: 10, name: "Осколок журнала", description: "Фрагмент логов NullReference", icon: "📜" },
  { id: "artifact_firewall_key", checkpointLevel: 20, name: "Ключ файрвола", description: "Открывает периметр лаборатории", icon: "🔑" },
  { id: "artifact_monitor_patch", checkpointLevel: 30, name: "Патч мониторинга", description: "Восстанавливает датчики зала B", icon: "🖥️" },
  { id: "artifact_tunnel_map", checkpointLevel: 40, name: "Карта туннеля", description: "Маршрут к серверной A", icon: "🗺️" },
  { id: "artifact_backup_token", checkpointLevel: 60, name: "Токен бэкапа", description: "Доступ к холодному резерву", icon: "💾" },
  { id: "artifact_cipher_note", checkpointLevel: 70, name: "Записка Шифра", description: "Подсказка о внутреннем предателе", icon: "🔐" },
  { id: "artifact_archive_lens", checkpointLevel: 80, name: "Линза архива", description: "Видит скрытые ветки данных", icon: "🔍" },
  { id: "artifact_bridge_code", checkpointLevel: 90, name: "Код моста", description: "Связывает ранги 2 и 3", icon: "🌉" },
  { id: "artifact_clue_bundle", checkpointLevel: 110, name: "Связка улик", description: "Доказательства для Стража", icon: "📁" },
  { id: "artifact_glitch_seed", checkpointLevel: 130, name: "Семя Глитча", description: "Ошибка, которую можно исправить", icon: "⚡" },
  { id: "artifact_guardian_ring", checkpointLevel: 140, name: "Кольцо Стража", description: "Ключ к ядру защиты", icon: "💍" },
];

export function getArtifactForCheckpoint(level: number): StoryArtifact | undefined {
  return STORY_ARTIFACTS.find((a) => a.checkpointLevel === level);
}

export function getArtifactById(id: string): StoryArtifact | undefined {
  return STORY_ARTIFACTS.find((a) => a.id === id);
}
