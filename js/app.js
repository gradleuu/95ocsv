// Field definitions
const fields = [
  { name: "itemID", type: "text", category: "basic" },
  { name: "itemID2", type: "text", category: "basic" },
  { name: "itemType", type: "text", category: "basic" },
  { name: "SortingLayerType", type: "text", category: "basic" },
  { name: "InventoryOrderType", type: "text", category: "basic" },
  { name: "IsValidForAuctionHouse", type: "select", options: ["", "0", "1"], category: "basic" },
  { name: "BlockSortingOrderInLayer", type: "text", category: "sorting" },
  { name: "BlockClass", type: "text", category: "classification" },
  { name: "DoesBlockHaveCollider", type: "select", options: ["", "0", "1"], category: "physics" },
  { name: "BlockColliderOneWay", type: "select", options: ["", "0", "1"], category: "physics" },
  { name: "HitsRequired", type: "text", category: "gameplay" },
  { name: "TreeDropSeedPercentage", type: "text", category: "drops" },
  { name: "TreeDropBlockRange", type: "range", category: "drops" },
  { name: "TreeDropGemRange", type: "range", category: "drops" },
  { name: "BlockDropSeedPercentage", type: "text", category: "drops" },
  { name: "BlockDropBlockPercentage", type: "text", category: "drops" },
  { name: "BlockDropGemRangeOrPercentage", type: "text", category: "drops" },
  { name: "TreeExtraDropBlock", type: "text", category: "drops" },
  { name: "TreeExtraDropChance", type: "text", category: "drops" },
  { name: "BlockExtraDropBlock", type: "text", category: "drops" },
  { name: "BlockExtraDropChance", type: "text", category: "drops" },
  { name: "BlockCustomGroups", type: "text", category: "classification" },
  { name: "RecycleValue", type: "text", category: "economy" },
  { name: "FirstCrossBreedingPart", type: "text", category: "breeding" },
  { name: "CrossBreeding", type: "text", category: "breeding" },
  { name: "ShouldBelowSpriteUseAlternativeSprite", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "BlockGroundDamping", type: "text", category: "physics" },
  { name: "BlockRunSpeed", type: "text", category: "physics" },
  { name: "BlockGravity", type: "text", category: "physics" },
  { name: "BlockMaxFallVelocity", type: "text", category: "physics" },
  { name: "BlockAirResistance", type: "text", category: "physics" },
  { name: "BlockJumpHeight", type: "text", category: "physics" },
  { name: "BlockJumpHeight60FPS", type: "text", category: "physics" },
  { name: "IsBlockTrampolin", type: "select", options: ["", "0", "1"], category: "physics" },
  { name: "IsBlockSpring", type: "select", options: ["", "0", "1"], category: "physics" },
  { name: "IsBlockHot", type: "select", options: ["", "0", "1"], category: "effects" },
  { name: "IsBlockPinball", type: "select", options: ["", "0", "1"], category: "physics" },
  { name: "BlockBounceForce", type: "text", category: "physics" },
  { name: "BlockBounceForce60FPS", type: "text", category: "physics" },
  { name: "IsBlockSwimming", type: "select", options: ["", "0", "1"], category: "physics" },
  { name: "IsBlockTradeable", type: "select", options: ["", "0", "1"], category: "economy" },
  { name: "BlockParticleColor", type: "text", category: "visual" },
  { name: "TreeHSL", type: "text", category: "visual" },
  { name: "SeedHSL", type: "text", category: "visual" },
  { name: "IsSeed", type: "select", options: ["", "0", "1"], category: "classification" },
  { name: "BlockTreeSpriteIndex", type: "text", category: "visual" },
  { name: "BlockSeedSpriteIndex", type: "text", category: "visual" },
  { name: "GrowthTimeInSeconds", type: "text", category: "gameplay" },
  { name: "CanBlockBeBehindWater", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "ShouldBlockUseSpriteAnimation", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "BlockSpriteAnimationSpeed", type: "text", category: "visual" },
  { name: "ShouldBlockUseEffectSpriteAnimation", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "BlockEffectSpriteAnimationSpeed", type: "text", category: "visual" },
  { name: "ShouldBlockUseLight", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "BlockLightSpriteAnimationType", type: "text", category: "visual" },
  { name: "BlockHitEffectOffsetX", type: "text", category: "visual" },
  { name: "BlockHitEffectOffsetY", type: "text", category: "visual" },
  { name: "OffsetAnimationSpeedX", type: "text", category: "visual" },
  { name: "OffsetAnimationSpeedY", type: "text", category: "visual" },
  { name: "BlockHandItemType", type: "text", category: "classification" },
  { name: "ToolUsableForBlock", type: "text", category: "gameplay" },
  { name: "BlockStorageIndex", type: "text", category: "system" },
  { name: "BlockRange", type: "text", category: "gameplay" },
  { name: "CanSitDownToBlock", type: "select", options: ["", "0", "1"], category: "gameplay" },
  { name: "HitBuffer", type: "text", category: "gameplay" },
  { name: "NewBlockAnimationOn", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "ShowButtonWhenPlayerIsNearEnough", type: "select", options: ["", "0", "1"], category: "interaction" },
  { name: "ShowButtonWhenPlayerIsNearEnoughDistance", type: "text", category: "interaction" },
  { name: "BlockFadeInOutEffect", type: "text", category: "visual" },
  { name: "BlockEffectSpriteAnimationType", type: "text", category: "visual" },
  { name: "ShouldBlockUseAnimalAnimation", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "HidePlayerBlock", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "BlockDirection", type: "text", category: "placement" },
  { name: "SpriteAnimationLoopCount", type: "text", category: "visual" },
  { name: "IsBlockWind", type: "select", options: ["", "0", "1"], category: "effects" },
  { name: "HitForce", type: "text", category: "combat" },
  { name: "BattleDamage", type: "text", category: "combat" },
  { name: "Armor", type: "text", category: "combat" },
  { name: "FireElement", type: "text", category: "elements" },
  { name: "WaterElement", type: "text", category: "elements" },
  { name: "EarthElement", type: "text", category: "elements" },
  { name: "AirElement", type: "text", category: "elements" },
  { name: "LightElement", type: "text", category: "elements" },
  { name: "DarkElement", type: "text", category: "elements" },
  { name: "CritChance", type: "text", category: "combat" },
  { name: "BlockMaterialClass", type: "text", category: "classification" },
  { name: "BlockComplexity", type: "text", category: "system" },
  { name: "SpriteContainsAlpha", type: "select", options: ["", "0", "1"], category: "visual" },
  { name: "PlayerJumpModeForBlock", type: "text", category: "physics" },
  { name: "IsBlockElastic", type: "select", options: ["", "0", "1"], category: "physics" },
  { name: "ShouldGiveBlockBackIntoInventory", type: "select", options: ["", "0", "1"], category: "gameplay" },
  { name: "BlockSkinColorIndex", type: "text", category: "visual" },
  { name: "ShardRarity", type: "text", category: "system" },
  { name: "ShouldCausePoisoned", type: "select", options: ["", "0", "1"], category: "effects" },
  { name: "BlockMaxCountInWorld", type: "text", category: "system" }
];

// Generate the form fields
const fieldsContainer = document.getElementById('fieldsContainer');

fields.forEach(field => {
  const formGroup = document.createElement('div');
  formGroup.className = `form-group ${field.category}`;
  formGroup.dataset.name = field.name.toLowerCase();

  const label = document.createElement('label');
  label.textContent = field.name;
  label.setAttribute('for', field.name);
  formGroup.appendChild(label);

  if (field.type === 'select') {
    const select = document.createElement('select');
    select.id = field.name;
    select.name = field.name;

    field.options.forEach(option => {
      const optionElement = document.createElement('option');
      optionElement.value = option;
      optionElement.textContent = option === '' ? 'Empty' : option;
      select.appendChild(optionElement);
    });

    formGroup.appendChild(select);
  } else if (field.type === 'range') {
    const rangeDiv = document.createElement('div');
    rangeDiv.className = 'range-input';

    const minInput = document.createElement('input');
    minInput.type = 'text';
    minInput.id = `${field.name}Min`;
    minInput.name = `${field.name}Min`;
    minInput.placeholder = 'Min';

    const maxInput = document.createElement('input');
    maxInput.type = 'text';
    maxInput.id = `${field.name}Max`;
    maxInput.name = `${field.name}Max`;
    maxInput.placeholder = 'Max';

    rangeDiv.appendChild(minInput);
    rangeDiv.appendChild(maxInput);
    formGroup.appendChild(rangeDiv);
  } else {
    const input = document.createElement('input');
    input.type = 'text';
    input.id = field.name;
    input.name = field.name;
    formGroup.appendChild(input);
  }

  fieldsContainer.appendChild(formGroup);
});

// Generate string button
document.getElementById('generateBtn').addEventListener('click', function() {
  const values = [];

  fields.forEach(field => {
    if (field.type === 'range') {
      const minValue = document.getElementById(`${field.name}Min`).value || '';
      const maxValue = document.getElementById(`${field.name}Max`).value || '';

      if (minValue || maxValue) {
        values.push(`${minValue}-${maxValue}`);
      } else {
        values.push('');
      }
    } else {
      const value = document.getElementById(field.name).value;
      values.push(value);
    }
  });

  const outputString = values.join(',');
  document.getElementById('outputString').value = outputString;
});

// Copy button
document.getElementById('copyBtn').addEventListener('click', function() {
  const outputField = document.getElementById('outputString');
  outputField.select();
  document.execCommand('copy');

  const copyMessage = document.getElementById('copyMessage');
  copyMessage.style.display = 'block';

  setTimeout(() => {
    copyMessage.style.display = 'none';
  }, 2000);
});

// Show All/Basic Fields buttons
document.getElementById('showAll').addEventListener('click', function() {
  document.querySelectorAll('.form-group').forEach(group => {
    group.style.display = 'block';
  });
});

document.getElementById('showBasic').addEventListener('click', function() {
  document.querySelectorAll('.form-group').forEach(group => {
    if (group.classList.contains('basic')) {
      group.style.display = 'block';
    } else {
      group.style.display = 'none';
    }
  });
});

// Clear All button
document.getElementById('clearAll').addEventListener('click', function() {
  fields.forEach(field => {
    if (field.type === 'range') {
      document.getElementById(`${field.name}Min`).value = '';
      document.getElementById(`${field.name}Max`).value = '';
    } else if (field.type === 'select') {
      document.getElementById(field.name).selectedIndex = 0;
    } else {
      document.getElementById(field.name).value = '';
    }
  });
  document.getElementById('outputString').value = '';
});

// Field filter
document.getElementById('fieldFilter').addEventListener('input', function(e) {
  const filter = e.target.value.toLowerCase();

  document.querySelectorAll('.form-group').forEach(group => {
    const fieldName = group.dataset.name;

    if (fieldName.includes(filter)) {
      group.style.display = 'block';
    } else {
      group.style.display = 'none';
    }
  });
});

// Replace the existing loadExample function with this new implementation
// This function now reads the string from the output textarea and populates the form fields
function loadFromString() {
  // Get the string from the output textarea
  const inputString = document.getElementById('outputString').value.trim();

  if (!inputString) {
    alert('The output string is empty. Please enter a comma-separated string first.');
    return;
  }

  // Split the string by commas
  const values = inputString.split(',');

  // Loop through each field and set the appropriate value
  fields.forEach((field, index) => {
    // Only process if we have a value for this field
    if (index < values.length) {
      const value = values[index];

      if (field.type === 'range') {
        // Handle range fields (with min-max format)
        const rangeParts = value.split('-');
        if (rangeParts.length === 2) {
          document.getElementById(`${field.name}Min`).value = rangeParts[0];
          document.getElementById(`${field.name}Max`).value = rangeParts[1];
        } else {
          // If not in min-max format, clear the fields
          document.getElementById(`${field.name}Min`).value = '';
          document.getElementById(`${field.name}Max`).value = '';
        }
      } else if (field.type === 'select') {
        // Handle select fields
        const selectElement = document.getElementById(field.name);

        // Find if the value exists in the options
        const optionExists = Array.from(selectElement.options).some(option => option.value === value);

        if (optionExists) {
          selectElement.value = value;
        } else {
          // Default to first option if value not found
          selectElement.selectedIndex = 0;
        }
      } else {
        // Handle regular text fields
        document.getElementById(field.name).value = value;
      }
    }
  });
}

// Update the example button to use the new function
document.getElementById('exampleBtn').addEventListener('click', loadFromString);

// Show all fields by default
document.getElementById('showAll').click();

// Update exampleBtn text to reflect new functionality
window.addEventListener('DOMContentLoaded', () => {
  const exampleBtn = document.getElementById('exampleBtn');
  exampleBtn.textContent = 'Load From String';
});
