/**
 * GREEN HAVEN — Interactive Plant Care Studio Assistant & Guides
 */

document.addEventListener('DOMContentLoaded', () => {
  const categorySelect = document.getElementById('care-category-select');
  const lightSelect = document.getElementById('care-light-select');
  const outputBox = document.getElementById('care-assistant-output');

  const CARE_LIBRARY = {
    'indoor-foliage': {
      title: 'Tropical Indoor Foliage (Monstera, Philodendron, Calathea)',
      watering: 'Water thoroughly when the top 2 inches of soil feel dry, roughly every 6-8 days.',
      soil: 'Aerated chunky mix with cocopeat, pine bark, and perlite for breathable roots.',
      fertilizer: 'Feed every 3-4 weeks during spring and monsoon with diluted liquid seaweed.',
      tip: 'Wipe broad leaves monthly with a damp cotton cloth so pores absorb indirect light efficiently.'
    },
    'air-purifying': {
      title: 'Air-Purifying & Resilient Greens (Snake Plant, ZZ, Peace Lily)',
      watering: 'Snake & ZZ prefer drying out (every 12-16 days); Peace Lily prefers lightly moist soil.',
      soil: 'Fast-draining loam blended with pumice or coarse river sand.',
      fertilizer: 'Light balanced organic feed once every 6-8 weeks during active growth.',
      tip: 'Avoid standing water in saucer trays; root rot is far more common than underwatering.'
    },
    'succulents': {
      title: 'Succulents & Desert Cacti (Aloe Vera, Jade, Cactus Trio)',
      watering: 'Soak deeply only when soil is completely dry bone-deep—every 12-21 days.',
      soil: 'High-grit cactus mix (50% coarse sand/perlite, 50% composted loam).',
      fertilizer: 'Minimal feeding—once every 2 months during warm months.',
      tip: 'Terracotta pots naturally wick away extra moisture and protect succulent roots.'
    },
    'outdoor-flowering': {
      title: 'Sunlit Outdoor Bloomers (Rose, Hibiscus, Bougainvillea, Marigold)',
      watering: 'Water early in the morning every 2-3 days; increase slightly during peak summer heat.',
      soil: 'Fertile garden loam enriched with aged vermicompost and neem cake.',
      fertilizer: 'Potassium-rich organic bloom booster every 15-20 days.',
      tip: 'Deadhead spent blossoms regularly to encourage steady new buds.'
    },
    'medicinal': {
      title: 'Medicinal & Aromatic Herbs (Aloe, Lavender, Lucky Bamboo)',
      watering: 'Moderate consistent moisture for herbs; dry-cycle watering for Aloe.',
      soil: 'Clean, chemical-free organic potting mix with good drainage.',
      fertilizer: 'Pure vermicompost top-dressing once a month—skip synthetic sprays.',
      tip: 'Harvest outer stems gently using clean pruning shears above a leaf node.'
    }
  };

  const LIGHT_NOTES = {
    low: 'In lower light, plants drink water slower—extend watering intervals by 3-4 days and rotate pots weekly.',
    medium: 'Ideal for most tropical foliage; keep 4-6 feet back from sunlit windows with sheer curtains.',
    bright: 'Perfect for succulents, palms, and flowering terraces; watch afternoon glass heat in May-June.'
  };

  function updateAssistant() {
    if (!categorySelect || !lightSelect || !outputBox) return;
    const guide = CARE_LIBRARY[categorySelect.value] || CARE_LIBRARY['indoor-foliage'];
    const lightTip = LIGHT_NOTES[lightSelect.value] || LIGHT_NOTES.medium;

    outputBox.innerHTML = `
      <span class="eyebrow">Recommended Care Routine</span>
      <h3 class="serif-title" style="font-size:1.6rem;margin-bottom:1rem;">${guide.title}</h3>
      <div class="spec-grid">
        <div class="spec-box"><span>Watering Rhythm</span><strong>${guide.watering}</strong></div>
        <div class="spec-box"><span>Soil Blend</span><strong>${guide.soil}</strong></div>
        <div class="spec-box"><span>Nutrition</span><strong>${guide.fertilizer}</strong></div>
        <div class="spec-box"><span>Light Adjustment</span><strong>${lightTip}</strong></div>
      </div>
      <p style="color:var(--text-muted);font-size:0.95rem;"><strong>Botanist Note:</strong> ${guide.tip}</p>
    `;
  }

  if (categorySelect && lightSelect) {
    categorySelect.addEventListener('change', updateAssistant);
    lightSelect.addEventListener('change', updateAssistant);
    updateAssistant();
  }

  // Seasonal Tabs
  document.querySelectorAll('.js-season-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.js-season-tab').forEach((t) => t.classList.remove('is-active'));
      tab.classList.add('is-active');
      const target = tab.dataset.season;
      document.querySelectorAll('.js-season-panel').forEach((panel) => {
        panel.hidden = panel.dataset.season !== target;
      });
    });
  });
});
