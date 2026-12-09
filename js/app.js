const fields = [{name: "itemID", type: "text", category: "basic"}, {
  name: "itemID2",
  type: "text",
  category: "basic"
}, {name: "itemType", type: "text", category: "basic"}, {
  name: "SortingLayerType",
  type: "text",
  category: "basic"
}, {name: "InventoryOrderType", type: "text", category: "basic"}, {
  name: "IsValidForAuctionHouse",
  type: "select",
  options: ["", "0", "1"],
  category: "basic"
}, {name: "BlockSortingOrderInLayer", type: "text", category: "sorting"}, {
  name: "BlockClass",
  type: "text",
  category: "classification"
}, {
  name: "DoesBlockHaveCollider",
  type: "select",
  options: ["", "0", "1"],
  category: "physics"
}, {name: "BlockColliderOneWay", type: "select", options: ["", "0", "1"], category: "physics"}, {
  name: "HitsRequired",
  type: "text",
  category: "gameplay"
}, {name: "TreeDropSeedPercentage", type: "text", category: "drops"}, {
  name: "TreeDropBlockRange",
  type: "range",
  category: "drops"
}, {name: "TreeDropGemRange", type: "range", category: "drops"}, {
  name: "BlockDropSeedPercentage",
  type: "text",
  category: "drops"
}, {name: "BlockDropBlockPercentage", type: "text", category: "drops"}, {
  name: "BlockDropGemRangeOrPercentage",
  type: "text",
  category: "drops"
}, {name: "TreeExtraDropBlock", type: "text", category: "drops"}, {
  name: "TreeExtraDropChance",
  type: "text",
  category: "drops"
}, {name: "BlockExtraDropBlock", type: "text", category: "drops"}, {
  name: "BlockExtraDropChance",
  type: "text",
  category: "drops"
}, {name: "BlockCustomGroups", type: "text", category: "classification"}, {
  name: "RecycleValue",
  type: "text",
  category: "economy"
}, {name: "FirstCrossBreedingPart", type: "text", category: "breeding"}, {
  name: "CrossBreeding",
  type: "text",
  category: "breeding"
}, {
  name: "ShouldBelowSpriteUseAlternativeSprite",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {name: "BlockGroundDamping", type: "text", category: "physics"}, {
  name: "BlockRunSpeed",
  type: "text",
  category: "physics"
}, {name: "BlockGravity", type: "text", category: "physics"}, {
  name: "BlockMaxFallVelocity",
  type: "text",
  category: "physics"
}, {name: "BlockAirResistance", type: "text", category: "physics"}, {
  name: "BlockJumpHeight",
  type: "text",
  category: "physics"
}, {name: "BlockJumpHeight60FPS", type: "text", category: "physics"}, {
  name: "IsBlockTrampolin",
  type: "select",
  options: ["", "0", "1"],
  category: "physics"
}, {name: "IsBlockSpring", type: "select", options: ["", "0", "1"], category: "physics"}, {
  name: "IsBlockHot",
  type: "select",
  options: ["", "0", "1"],
  category: "effects"
}, {name: "IsBlockPinball", type: "select", options: ["", "0", "1"], category: "physics"}, {
  name: "BlockBounceForce",
  type: "text",
  category: "physics"
}, {name: "BlockBounceForce60FPS", type: "text", category: "physics"}, {
  name: "IsBlockSwimming",
  type: "select",
  options: ["", "0", "1"],
  category: "physics"
}, {
  name: "IsBlockTradeable",
  type: "select",
  options: ["", "0", "1"],
  category: "economy"
}, {name: "BlockParticleColor", type: "text", category: "visual"}, {
  name: "TreeHSL",
  type: "text",
  category: "visual"
}, {name: "SeedHSL", type: "text", category: "visual"}, {
  name: "IsSeed",
  type: "select",
  options: ["", "0", "1"],
  category: "classification"
}, {name: "BlockTreeSpriteIndex", type: "text", category: "visual"}, {
  name: "BlockSeedSpriteIndex",
  type: "text",
  category: "visual"
}, {name: "GrowthTimeInSeconds", type: "text", category: "gameplay"}, {
  name: "CanBlockBeBehindWater",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {
  name: "ShouldBlockUseSpriteAnimation",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {name: "BlockSpriteAnimationSpeed", type: "text", category: "visual"}, {
  name: "ShouldBlockUseEffectSpriteAnimation",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {name: "BlockEffectSpriteAnimationSpeed", type: "text", category: "visual"}, {
  name: "ShouldBlockUseLight",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {name: "BlockLightSpriteAnimationType", type: "text", category: "visual"}, {
  name: "BlockHitEffectOffsetX",
  type: "text",
  category: "visual"
}, {name: "BlockHitEffectOffsetY", type: "text", category: "visual"}, {
  name: "OffsetAnimationSpeedX",
  type: "text",
  category: "visual"
}, {name: "OffsetAnimationSpeedY", type: "text", category: "visual"}, {
  name: "BlockHandItemType",
  type: "text",
  category: "classification"
}, {name: "ToolUsableForBlock", type: "text", category: "gameplay"}, {
  name: "BlockStorageIndex",
  type: "text",
  category: "system"
}, {name: "BlockRange", type: "text", category: "gameplay"}, {
  name: "CanSitDownToBlock",
  type: "select",
  options: ["", "0", "1"],
  category: "gameplay"
}, {name: "HitBuffer", type: "text", category: "gameplay"}, {
  name: "NewBlockAnimationOn",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {
  name: "ShowButtonWhenPlayerIsNearEnough",
  type: "select",
  options: ["", "0", "1"],
  category: "interaction"
}, {
  name: "ShowButtonWhenPlayerIsNearEnoughDistance",
  type: "text",
  category: "interaction"
}, {name: "BlockFadeInOutEffect", type: "text", category: "visual"}, {
  name: "BlockEffectSpriteAnimationType",
  type: "text",
  category: "visual"
}, {
  name: "ShouldBlockUseAnimalAnimation",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {name: "HidePlayerBlock", type: "select", options: ["", "0", "1"], category: "visual"}, {
  name: "BlockDirection",
  type: "text",
  category: "placement"
}, {name: "SpriteAnimationLoopCount", type: "text", category: "visual"}, {
  name: "IsBlockWind",
  type: "select",
  options: ["", "0", "1"],
  category: "effects"
}, {name: "HitForce", type: "text", category: "combat"}, {
  name: "BattleDamage",
  type: "text",
  category: "combat"
}, {name: "Armor", type: "text", category: "combat"}, {
  name: "FireElement",
  type: "text",
  category: "elements"
}, {name: "WaterElement", type: "text", category: "elements"}, {
  name: "EarthElement",
  type: "text",
  category: "elements"
}, {name: "AirElement", type: "text", category: "elements"}, {
  name: "LightElement",
  type: "text",
  category: "elements"
}, {name: "DarkElement", type: "text", category: "elements"}, {
  name: "CritChance",
  type: "text",
  category: "combat"
}, {name: "BlockMaterialClass", type: "text", category: "classification"}, {
  name: "BlockComplexity",
  type: "text",
  category: "system"
}, {
  name: "SpriteContainsAlpha",
  type: "select",
  options: ["", "0", "1"],
  category: "visual"
}, {name: "PlayerJumpModeForBlock", type: "text", category: "physics"}, {
  name: "IsBlockElastic",
  type: "select",
  options: ["", "0", "1"],
  category: "physics"
}, {
  name: "ShouldGiveBlockBackIntoInventory",
  type: "select",
  options: ["", "0", "1"],
  category: "gameplay"
}, {name: "BlockSkinColorIndex", type: "text", category: "visual"}, {
  name: "ShardRarity",
  type: "text",
  category: "system"
}, {
  name: "ShouldCausePoisoned",
  type: "select",
  options: ["", "0", "1"],
  category: "effects"
}, {name: "BlockMaxCountInWorld", type: "text", category: "system"},
   {name: "SetBlockLevelRequirement", type: "text", category: "classification"}]

const groups = [
  { id: 'identity', label: 'General', fields: [
    'itemID', 'itemID2', 'itemType', 'BlockClass', 'BlockCustomGroups',
    'BlockMaterialClass', 'IsSeed', 'SetBlockLevelRequirement'
  ] },
  { id: 'inventory', label: 'Sorting', fields: [
    'SortingLayerType', 'InventoryOrderType', 'BlockSortingOrderInLayer',
    'BlockStorageIndex', 'BlockComplexity', 'BlockMaxCountInWorld', 'ShardRarity'
  ] },
  { id: 'physics', label: 'Physics', fields: [
    'DoesBlockHaveCollider', 'BlockColliderOneWay', 'BlockGroundDamping', 'BlockRunSpeed',
    'BlockGravity', 'BlockMaxFallVelocity', 'BlockAirResistance', 'BlockJumpHeight',
    'BlockJumpHeight60FPS', 'IsBlockTrampolin', 'IsBlockSpring', 'IsBlockPinball',
    'BlockBounceForce', 'BlockBounceForce60FPS', 'IsBlockSwimming', 'PlayerJumpModeForBlock',
    'IsBlockElastic'
  ] },
  { id: 'drops', label: 'Drops', fields: [
    'TreeDropSeedPercentage', 'TreeDropBlockRange', 'TreeDropGemRange',
    'BlockDropSeedPercentage', 'BlockDropBlockPercentage', 'BlockDropGemRangeOrPercentage',
    'TreeExtraDropBlock', 'TreeExtraDropChance', 'BlockExtraDropBlock', 'BlockExtraDropChance'
  ] },
  { id: 'appearance', label: 'Rendering', fields: [
    'ShouldBelowSpriteUseAlternativeSprite', 'BlockParticleColor', 'TreeHSL', 'SeedHSL',
    'BlockTreeSpriteIndex', 'BlockSeedSpriteIndex', 'CanBlockBeBehindWater',
    'ShouldBlockUseSpriteAnimation', 'BlockSpriteAnimationSpeed',
    'ShouldBlockUseEffectSpriteAnimation', 'BlockEffectSpriteAnimationSpeed',
    'ShouldBlockUseLight', 'BlockLightSpriteAnimationType', 'BlockHitEffectOffsetX',
    'BlockHitEffectOffsetY', 'OffsetAnimationSpeedX', 'OffsetAnimationSpeedY',
    'NewBlockAnimationOn', 'BlockFadeInOutEffect', 'BlockEffectSpriteAnimationType',
    'ShouldBlockUseAnimalAnimation', 'HidePlayerBlock', 'SpriteAnimationLoopCount',
    'SpriteContainsAlpha', 'BlockSkinColorIndex'
  ] },
  { id: 'gameplay', label: 'Behavior', fields: [
    'HitsRequired', 'GrowthTimeInSeconds', 'BlockHandItemType', 'ToolUsableForBlock',
    'BlockRange', 'CanSitDownToBlock', 'HitBuffer', 'ShouldGiveBlockBackIntoInventory'
  ] },
  { id: 'interaction', label: 'Interaction', fields: [
    'ShowButtonWhenPlayerIsNearEnough', 'ShowButtonWhenPlayerIsNearEnoughDistance',
    'BlockDirection'
  ] },
  { id: 'combat', label: 'Combat', fields: [
    'HitForce', 'BattleDamage', 'Armor', 'CritChance'
  ] },
  { id: 'elements', label: 'Elements', fields: [
    'FireElement', 'WaterElement', 'EarthElement', 'AirElement', 'LightElement', 'DarkElement'
  ] },
  { id: 'effects', label: 'Effects', fields: [
    'IsBlockHot', 'IsBlockWind', 'ShouldCausePoisoned'
  ] },
  { id: 'economy', label: 'Trade', fields: [
    'IsValidForAuctionHouse', 'IsBlockTradeable', 'RecycleValue'
  ] },
  { id: 'breeding', label: 'Breeding', fields: [
    'FirstCrossBreedingPart', 'CrossBreeding'
  ] }
];

const fieldsContainer = document.getElementById('fieldsContainer');
const categoryNav = document.getElementById('categoryNav');
const fieldFilter = document.getElementById('fieldFilter');
const outputField = document.getElementById('outputString');
const emptyState = document.getElementById('emptyState');
const changedValues = document.getElementById('changedValues');
const copyButton = document.getElementById('copyBtn');
const loadButton = document.getElementById('exampleBtn');
const clearButton = document.getElementById('clearAll');
const generateButton = document.getElementById('generateBtn');
const actionButtons = [copyButton, loadButton, clearButton, generateButton];
const actionButtonLabels = new Map(actionButtons.map(button => [button, button.textContent.trim()]));
const actionButtonTimers = new WeakMap();
let activeGroup = 'all';
const groupSections = new Map();

const groupedNames = groups.flatMap(group => group.fields);
const fieldNames = fields.map(field => field.name);
const missingFields = fieldNames.filter(name => !groupedNames.includes(name));
const duplicateFields = groupedNames.filter((name, index) => groupedNames.indexOf(name) !== index);
if (missingFields.length || duplicateFields.length) {
  throw new Error(`Invalid field groups. Missing: ${missingFields.join(', ')}. Duplicates: ${duplicateFields.join(', ')}`);
}

function createFieldControl(field) {
  const group = document.createElement('div');
  group.className = 'form-group';
  group.dataset.name = field.name.toLowerCase();

  const label = document.createElement('span');
  label.className = 'field-label';
  label.id = `field-label-${field.name}`;
  label.textContent = field.name;
  group.appendChild(label);

  if (field.type === 'select') {
    const value = document.createElement('input');
    value.type = 'hidden';
    value.id = field.name;
    value.name = field.name;
    value.value = '';
    value.className = 'binary-value';

    const toggle = document.createElement('div');
    toggle.className = 'binary-toggle';
    toggle.setAttribute('role', 'group');
    toggle.setAttribute('aria-labelledby', label.id);

    ['0', '1'].forEach(option => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'binary-option';
      button.dataset.value = option;
      button.setAttribute('aria-label', `${field.name}: ${option}`);
      button.setAttribute('aria-pressed', 'false');
      const optionLabel = document.createElement('span');
      optionLabel.textContent = option;
      optionLabel.setAttribute('aria-hidden', 'true');
      button.appendChild(optionLabel);
      button.addEventListener('click', () => {
        value.value = value.value === option ? '' : option;
        updateBinaryToggle(field.name);
        updateChangedValues();
      });
      toggle.appendChild(button);
    });

    group.append(value, toggle);
  } else if (field.type === 'range') {
    const range = document.createElement('div');
    range.className = 'range-input';

    ['Min', 'Max'].forEach(part => {
      const input = document.createElement('input');
      input.type = 'text';
      input.id = `${field.name}${part}`;
      input.name = `${field.name}${part}`;
      input.placeholder = part;
      input.setAttribute('aria-label', `${field.name} ${part.toLowerCase()}`);
      input.autocomplete = 'off';
      input.spellcheck = false;
      range.appendChild(input);
    });

    group.appendChild(range);
  } else {
    const input = document.createElement('input');
    input.type = 'text';
    input.id = field.name;
    input.name = field.name;
    input.setAttribute('aria-labelledby', label.id);
    input.autocomplete = 'off';
    input.spellcheck = false;
    group.appendChild(input);
  }

  return group;
}

function updateBinaryToggle(fieldName) {
  const value = document.getElementById(fieldName).value;
  const group = document.getElementById(fieldName)?.parentElement;
  const toggle = group?.querySelector('.binary-toggle');
  if (!toggle) return;

  toggle.querySelectorAll('.binary-option').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.value === value));
  });
}

function createGroup(group) {
  const section = document.createElement('section');
  section.className = 'field-section';
  section.dataset.group = group.id;
  section.setAttribute('aria-labelledby', `group-${group.id}`);

  const heading = document.createElement('h2');
  heading.className = 'group-heading';
  heading.id = `group-${group.id}`;
  heading.textContent = group.label;

  const grid = document.createElement('div');
  grid.className = 'category-fields';
  const groupFields = new Set(group.fields);
  fields.filter(field => groupFields.has(field.name)).forEach(field => {
    grid.appendChild(createFieldControl(field));
  });

  section.append(heading, grid);
  fieldsContainer.appendChild(section);
  groupSections.set(group.id, section);
}

function createNavigation() {
  const items = [{ id: 'all', label: 'All' }, ...groups.map(group => ({ id: group.id, label: group.label }))];

  items.forEach(item => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'category-button';
    button.dataset.group = item.id;
    button.textContent = item.label;
    button.setAttribute('aria-pressed', String(item.id === activeGroup));
    categoryNav.appendChild(button);
  });
}

function updateFieldVisibility() {
  const query = fieldFilter.value.trim().toLowerCase();
  let visible = 0;

  groups.forEach(group => {
    const section = groupSections.get(group.id);
    const selected = activeGroup === 'all' || activeGroup === group.id;
    let groupVisible = 0;

    section.querySelectorAll('.form-group').forEach(fieldGroup => {
      const matches = selected && fieldGroup.dataset.name.includes(query);
      fieldGroup.hidden = !matches;
      if (matches) groupVisible += 1;
    });

    section.hidden = groupVisible === 0;
    visible += groupVisible;
  });

  categoryNav.querySelectorAll('.category-button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.group === activeGroup));
  });
  emptyState.hidden = visible !== 0;
}

function readFieldValue(field) {
  if (field.type === 'range') {
    const min = document.getElementById(`${field.name}Min`).value;
    const max = document.getElementById(`${field.name}Max`).value;
    return min || max ? `${min}-${max}` : '';
  }
  return document.getElementById(field.name).value;
}

function updateChangedValues() {
  const changed = fields
    .map(field => ({ name: field.name, value: readFieldValue(field) }))
    .filter(field => field.value !== '');

  changedValues.replaceChildren();
  if (!changed.length) {
    const empty = document.createElement('p');
    empty.className = 'changes-empty';
    empty.textContent = 'No changes';
    changedValues.appendChild(empty);
    return;
  }

  changed.forEach(field => {
    const row = document.createElement('div');
    row.className = 'change-row';
    const name = document.createElement('span');
    name.className = 'change-name';
    name.textContent = field.name;
    const value = document.createElement('span');
    value.className = 'change-value';
    value.textContent = field.value;
    row.append(name, value);
    changedValues.appendChild(row);
  });
}

function setActionFeedback(button, label, state = '') {
  window.clearTimeout(actionButtonTimers.get(button));
  button.textContent = label;
  button.classList.toggle('is-success', state === 'success');
  button.classList.toggle('is-error', state === 'error');

  if (label !== actionButtonLabels.get(button)) {
    const timer = window.setTimeout(() => {
      button.textContent = actionButtonLabels.get(button);
      button.classList.remove('is-success', 'is-error');
      actionButtonTimers.delete(button);
    }, 1500);
    actionButtonTimers.set(button, timer);
  }
}

function generateString() {
  outputField.value = fields.map(readFieldValue).join(',');
  updateChangedValues();
  setActionFeedback(generateButton, 'Generated!', 'success');
}

function loadFromString() {
  const value = outputField.value.trim();
  if (!value) {
    outputField.focus();
    setActionFeedback(loadButton, 'Empty', 'error');
    return;
  }

  const values = value.split(',');
  fields.forEach((field, index) => {
    const fieldValue = values[index] ?? '';
    if (field.type === 'range') {
      const parts = fieldValue.split('-');
      document.getElementById(`${field.name}Min`).value = parts.length === 2 ? parts[0] : '';
      document.getElementById(`${field.name}Max`).value = parts.length === 2 ? parts[1] : '';
    } else if (field.type === 'select') {
      const valueField = document.getElementById(field.name);
      valueField.value = field.options.includes(fieldValue) ? fieldValue : '';
      updateBinaryToggle(field.name);
    } else {
      document.getElementById(field.name).value = fieldValue;
    }
  });
  updateChangedValues();
  setActionFeedback(loadButton, 'Loaded!', 'success');
}

function clearAll() {
  fields.forEach(field => {
    if (field.type === 'range') {
      document.getElementById(`${field.name}Min`).value = '';
      document.getElementById(`${field.name}Max`).value = '';
    } else {
      document.getElementById(field.name).value = '';
      if (field.type === 'select') updateBinaryToggle(field.name);
    }
  });
  outputField.value = '';
  updateChangedValues();
  setActionFeedback(copyButton, actionButtonLabels.get(copyButton));
  setActionFeedback(clearButton, 'Cleared!', 'success');
}

async function copyResult() {
  if (!outputField.value) {
    setActionFeedback(copyButton, 'Empty', 'error');
    return;
  }

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(outputField.value);
    } else {
      outputField.focus();
      outputField.select();
      if (!document.execCommand('copy')) throw new Error('Copy failed');
      outputField.setSelectionRange(0, 0);
    }
    setActionFeedback(copyButton, 'Copied!', 'success');
  } catch (error) {
    setActionFeedback(copyButton, 'Failed', 'error');
    console.error('Unable to copy OCSV result:', error);
  }
}

groups.forEach(createGroup);
createNavigation();
updateFieldVisibility();
updateChangedValues();
fieldFilter.addEventListener('input', updateFieldVisibility);
fieldsContainer.addEventListener('input', updateChangedValues);
categoryNav.addEventListener('click', event => {
  const button = event.target.closest('.category-button');
  if (!button) return;
  activeGroup = button.dataset.group;
  updateFieldVisibility();
});
document.getElementById('generateBtn').addEventListener('click', generateString);
copyButton.addEventListener('click', copyResult);
document.getElementById('clearAll').addEventListener('click', clearAll);
document.getElementById('exampleBtn').addEventListener('click', loadFromString);
