import React from 'react';

export default function TitleScreen({
  selectedCharacter,
  setSelectedCharacter,
  currentLevel,
  setCurrentLevel,
  onStartGame,
  t,
  lang
}) {
  const [activeTab, setActiveTab] = React.useState('levels'); // Defaults to 'levels' tab!

  const characters = [
    { id: 'leaf', name: lang === 'ku' ? 'لێف' : (lang === 'ja' ? 'リーフ' : 'Leaf'), desc: t.character_desc_leaf, previewClass: 'char-preview leaf' },
    { id: 'kurdish', name: lang === 'ku' ? 'ڕۆژین' : (lang === 'ja' ? 'ロジン' : 'Rojin'), desc: t.character_desc_kurdish, previewClass: 'char-preview kurdish-warrior-custom' },
    { id: 'kazhal', name: lang === 'ku' ? 'کەژاڵ' : (lang === 'ja' ? 'カジャル' : 'Kazhal'), desc: t.character_desc_kazhal, previewClass: 'char-preview kazhal-custom' },
    { id: 'kurdish-male', name: lang === 'ku' ? 'سەلاحەدین' : (lang === 'ja' ? 'サラディン' : 'Saladin'), desc: t.character_desc_saladin, previewClass: 'char-preview kurdish-male-custom' }
  ];

  const levels = [
    { id: 0, badge: t.badge_l1, title: t.title_l1, desc: t.level_desc_hills },
    { id: 1, badge: t.badge_l2, title: t.title_l2, desc: t.level_desc_forest },
    { id: 2, badge: t.badge_l3, title: t.title_l3, desc: t.level_desc_citadel },
    { id: 3, badge: t.badge_l4, title: t.title_l4, desc: t.level_desc_troll },
    { id: 4, badge: t.badge_l5, title: t.title_l5, desc: t.level_desc_hard },
    { id: 5, badge: t.badge_l6, title: t.title_l6, desc: t.level_desc_fortress },
    { id: 6, badge: t.badge_l7, title: t.title_l7, desc: t.level_desc_mindend },
    { id: 7, badge: t.badge_l8, title: t.title_l8, desc: t.level_desc_zagros_storm },
    { id: 8, badge: t.badge_l9, title: t.title_l9, desc: t.level_desc_hewraman_mist },
    { id: 9, badge: t.badge_l10, title: t.title_l10, desc: t.level_desc_newroz_fire }
  ];

  return (
    <div className="overlay" id="ov-title">
      <div className="title-logo">
        {lang === 'ku' ? 'سەرکێشییەکانی کوردۆ' : (lang === 'ja' ? 'リーフのだいぼうけん' : 'Super Kurdo Adventure')}
      </div>
      <div className="title-sub">{t.subtitle}</div>
      
      <div className="kicker">
        {t.kicker}
      </div>

      <div className="ctrls">
        <div><b>← → / A D</b> {t.ctrls_move}　<b>SPACE / ↑</b> {t.ctrls_jump}　<b>SHIFT</b> {t.ctrls_dash}</div>
        <div><b>J / X</b> {t.ctrls_attack}　<b>P</b> {t.ctrls_pause}　<b>M</b> {t.ctrls_mute}</div>
      </div>

      <div className="title-tabs">
        <button 
          className={`tab-btn ${activeTab === 'levels' ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveTab('levels')}
        >
          {t.tab_stages}
        </button>
        <button 
          className={`tab-btn ${activeTab === 'heroes' ? 'active' : ''}`}
          type="button"
          onClick={() => setActiveTab('heroes')}
        >
          {t.tab_heroes}
        </button>
      </div>

      {activeTab === 'heroes' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <h3 style={{ margin: '8px 0 2px 0', fontSize: '12px', fontFamily: '"Press Start 2P"', color: '#ffd23f' }}>
            {t.select_hero}
          </h3>
          <div className="character-select" aria-label="character selection">
            {characters.map(char => (
              <button
                key={char.id}
                className={`character-card ${selectedCharacter === char.id ? 'active' : ''}`}
                type="button"
                onClick={() => setSelectedCharacter(char.id)}
                aria-pressed={selectedCharacter === char.id}
              >
                <i className={char.previewClass} aria-hidden="true"></i>
                <span>
                  <strong>{char.name}</strong>
                  <span>{char.desc}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'levels' && (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
          <h3 style={{ margin: '8px 0 2px 0', fontSize: '12px', fontFamily: '"Press Start 2P"', color: '#ffd23f' }}>
            {t.select_level}
          </h3>
          <div className="level-select-grid-4col" aria-label="level selection">
            {levels.map(lvl => (
              <button
                key={lvl.id}
                className={`level-card ${currentLevel === lvl.id ? 'active' : ''}`}
                type="button"
                onClick={() => setCurrentLevel(lvl.id)}
                aria-pressed={currentLevel === lvl.id}
              >
                <span className="level-badge">{lvl.badge}</span>
                <span className="level-title">{lvl.title}</span>
                <span className="level-desc">{lvl.desc}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <button className="btn" id="btn-start" onClick={onStartGame} style={{ marginTop: '12px' }}>
        {t.start_btn}
      </button>
    </div>
  );
}
