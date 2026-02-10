function renderAvatar(hero, size = 120) {
    const h = hero || { animal: "duck", color: "#ffaa00", accessory: "none" };
    const s = size;

    const animalImages = {
        duck: 'duck_kawaii_1768492370908.png',
        cat: 'cat_kawaii_1768492389129.png',
        dog: 'dog_kawaii_1768492405939.png',
        panda: 'panda_kawaii_1768492424199.png',
        fox: 'fox_kawaii_1768492440858.png'
    };

    const accessoryPaths = {
        glasses: `
          <svg><defs><linearGradient id="glassLens${s}"><stop offset="0%" style="stop-color:#60a5fa;stop-opacity:0.3"/><stop offset="100%" style="stop-color:#3b82f6;stop-opacity:0.1"/></linearGradient></defs>
          <ellipse cx="${s * 0.38}" cy="${s * 0.3}" rx="${s * 0.09}" ry="${s * 0.075}" fill="url(#glassLens${s})" stroke="#1f2937" stroke-width="3"/>
          <ellipse cx="${s * 0.62}" cy="${s * 0.3}" rx="${s * 0.09}" ry="${s * 0.075}" fill="url(#glassLens${s})" stroke="#1f2937" stroke-width="3"/>
          <path d="M${s * 0.47} ${s * 0.3} Q${s * 0.5} ${s * 0.32} ${s * 0.53} ${s * 0.3}" fill="none" stroke="#1f2937" stroke-width="3"/></svg>
        `,
        hat: `<svg><path d="M${s * 0.2} ${s * 0.14} L${s * 0.8} ${s * 0.14}" stroke="#ef4444" stroke-width="5"/></svg>`,
        crown: `<svg><path d="M${s * 0.22} ${s * 0.18} L${s * 0.3} ${s * 0.04} L${s * 0.4} ${s * 0.14} L${s * 0.5} ${s * 0.02} L${s * 0.6} ${s * 0.14} L${s * 0.7} ${s * 0.04} L${s * 0.78} ${s * 0.18}Z" fill="#fbbf24"/><circle cx="${s * 0.5}" cy="${s * 0.04}" r="${s * 0.025}" fill="#3b82f6"/></svg>`,
        mask: `<svg><path d="M${s * 0.22} ${s * 0.36} Q${s * 0.5} ${s * 0.44} ${s * 0.78} ${s * 0.36}" stroke="#3b82f6" stroke-width="3"/></svg>`
    };

    const imageSrc = animalImages[h.animal] || animalImages.duck;

    return `
        <div style="position:relative;width:${s}px;height:${s}px;display:inline-block;">
          <img src="${imageSrc}" alt="${h.animal}" style="width:100%;height:100%;object-fit:contain;"/>
          ${h.accessory && h.accessory !== 'none' ? accessoryPaths[h.accessory] || '' : ''}
        </div>
      `;
}
