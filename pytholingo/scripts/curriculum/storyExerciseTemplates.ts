/**
 * Длинные сюжетные шаблоны (10+ строк) — Stepik + лор лаборатории.
 */

import type { Exercise } from "./types";
import { getTargetSolutionLines } from "./codeProgression";
import { getLabNode } from "./storyTasks";
import { ex } from "./exercises/helpers";

export function tryStoryLongExercise(
  levelId: number,
  topic: string
): Exercise | null {
  const target = getTargetSolutionLines(levelId);
  if (target < 5) return null;

  const node = getLabNode(levelId);

  if (
    topic === "mini_project" ||
    topic === "files" ||
    topic === "json" ||
    target >= 20
  ) {
    return buildMiniProject(levelId, node, target);
  }

  if (topic === "for" || topic === "lists" || topic === "list_methods") {
    return buildAttackList(levelId, node, target);
  }

  if (topic === "functions" || topic === "dict") {
    return buildRestoreNode(levelId, node, target);
  }

  return null;
}

function buildAttackList(levelId: number, node: string, target: number): Exercise {
  const attacks = ["DDoS", "SQLi", "XSS", "MITM", "brute", "scan", "spoof"];
  const count = Math.min(attacks.length, Math.max(3, Math.floor(target / 2)));
  const slice = attacks.slice(0, count);
  const starter = `attacks = ${JSON.stringify(slice)}\nnode = '${node}'\n# Выведи каждую атаку\n`;
  const solutionLines = [
    `attacks = ${JSON.stringify(slice)}`,
    `node = '${node}'`,
    `total = 0`,
    `for attack in attacks:`,
    `    total += 1`,
    `    print(f'Узел {node} — атака {total}:', attack)`,
    `print(f'Всего атак: {total}')`,
  ];
  const expected =
    slice.map((a, i) => `Узел ${node} — атака ${i + 1}: ${a}`).join("\n") +
    `\nВсего атак: ${count}\n`;
  return ex(
    `Цикл по списку атак на узле «${node}» — выведи каждую и итог.`,
    starter,
    expected,
    solutionLines.join("\n"),
    "for attack in attacks: print(...)"
  );
}

function buildRestoreNode(levelId: number, node: string, target: number): Exercise {
  const code = levelId % 900 + 100;
  const solution = [
    `def restore_node(name):`,
    `    status = 'OK'`,
    `    code = ${code}`,
    `    print(f'Узел {name}: {status}, код {code}')`,
    `    return code`,
    ``,
    `def check_node(name, expected):`,
    `    result = restore_node(name)`,
    `    if result == expected:`,
    `        print('Проверка пройдена')`,
    `    else:`,
    `        print('Ошибка проверки')`,
    `    return result`,
    ``,
    `check_node('${node}', ${code})`,
  ].join("\n");
  const out = `Узел ${node}: OK, код ${code}\nПроверка пройдена\n`;
  return ex(
    `Напиши restore_node(name) и check_node(name, expected) для дешифратора «${node}».`,
    `# def restore_node(name):\n# def check_node(name, expected):\n`,
    out,
    solution,
    "def, print, return и if — как в Stepik."
  );
}

function buildMiniProject(levelId: number, node: string, target: number): Exercise {
  const pin = (levelId % 7) + 3;
  const guess = pin;

  if (target >= 24) {
    return buildLogParserProject(levelId, node);
  }

  if (target >= 20) {
    return buildShortLogParser(levelId, node);
  }

  const solution = [
    `secret = ${pin}`,
    `guess = ${guess}`,
    `node = '${node}'`,
    `for attempt in range(1, 4):`,
    `    if guess == secret:`,
    `        print(f'Узел {node}: пин угадан!')`,
    `        break`,
    `    print(f'Попытка {attempt}: мимо')`,
  ].join("\n");
  const expected = `Узел ${node}: пин угадан!\n`;
  return ex(
    `Мини-проект «Угадайка пин-кода» для узла «${node}» (secret=${pin}, guess=${guess}).`,
    `secret = ${pin}\nguess = ${guess}\n`,
    expected,
    solution,
    "for, if и break — как в Stepik."
  );
}

/** Средний парсер логов (~20–23 строки) */
function buildShortLogParser(levelId: number, node: string): Exercise {
  const ips = ["10.0.0.42", "192.168.1.7", "172.16.0.99"];
  const ip = ips[levelId % ips.length];
  const lastOctet = ip.split(".").pop();

  const solution = [
    `log = 'WARN hacker_ip=${ip} node=${node}'`,
    `target = '${node}'`,
    `found_ip = None`,
    `parts = log.split()`,
    `for part in parts:`,
    `    if 'node=' in part and target in part:`,
    `        node_ok = True`,
    `    if part.startswith('hacker_ip='):`,
    `        found_ip = part.split('=')[1]`,
    `if found_ip:`,
    `    print('IP хакера:', found_ip)`,
    `    octets = found_ip.split('.')`,
    `    print('Последний октет:', octets[-1])`,
    `    print('Узел:', target)`,
    `else:`,
    `    print('IP не найден')`,
  ].join("\n");

  const expected = `IP хакера: ${ip}\nПоследний октет: ${lastOctet}\nУзел: ${node}\n`;

  return ex(
    `Распарси лог и найди IP хакера для узла «${node}».`,
    `log = 'WARN hacker_ip=... node=${node}'\n`,
    expected,
    solution,
    "split, for, if — разбери строку по словам."
  );
}

/** Полноценный парсер логов (~25–30 строк) */
function buildLogParserProject(levelId: number, node: string): Exercise {
  const ips = ["10.0.0.42", "192.168.1.7", "172.16.0.99"];
  const ip = ips[levelId % ips.length];
  const lastOctet = ip.split(".").pop();
  const country = ["Арстотцка", "Колумбия", "Нордия"][levelId % 3];

  const solution = [
    `logs = [`,
    `    'INFO node=${node} status=OK',`,
    `    'WARN hacker_ip=${ip} node=${node}',`,
    `    'ERROR node=${node} breach=attempt',`,
    `]`,
    `target_node = '${node}'`,
    `found_ip = None`,
    `report = []`,
    ``,
    `for line in logs:`,
    `    if f'node={target_node}' not in line:`,
    `        continue`,
    `    parts = line.split()`,
    `    for part in parts:`,
    `        if part.startswith('hacker_ip='):`,
    `            found_ip = part.split('=')[1]`,
    ``,
    `if found_ip:`,
    `    report.append(f'IP хакера: {found_ip}')`,
    `    octets = found_ip.split('.')`,
    `    report.append(f'Последний октет: {octets[-1]}')`,
    `    report.append(f'Узел: {target_node}')`,
    `    report.append(f'Страна: ${country}')`,
    `    report.append('Статус: передано в Интерпол')`,
    `else:`,
    `    report.append('IP не найден')`,
    ``,
    `for line in report:`,
    `    print(line)`,
  ].join("\n");

  const expected = [
    `IP хакера: ${ip}`,
    `Последний октет: ${lastOctet}`,
    `Узел: ${node}`,
    `Страна: ${country}`,
    `Статус: передано в Интерпол`,
  ].join("\n") + "\n";

  return ex(
    `Мини-проект: распарси лог лаборатории и найди IP хакера для узла «${node}».`,
    `logs = [\n    'INFO node=${node} status=OK',\n    # добавь остальные строки и код парсинга\n]\n`,
    expected,
    solution,
    "split, цикл for, if и список report — как в Stepik продвинутый."
  );
}
