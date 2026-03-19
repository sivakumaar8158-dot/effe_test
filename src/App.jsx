import React, { useState } from 'react';
import { ShoppingBag, User, Menu, ChevronRight, ChevronLeft, Scissors, MessageSquare, Share, Heart, ZoomIn, Layers, Brush, CheckCircle2 } from 'lucide-react';
import './App.css';


const tabs = [
  { id: 'fabric', label: 'FABRIC', icon: Layers },
  { id: 'style', label: 'STYLE', icon: Scissors },
  { id: 'accent', label: 'ACCENTS', icon: Brush },
];

const fabrics = [
  { id: 'navy-wool', name: 'Navy Wool', price: 0, color: '#1a243b', type: 'Premium Wool' },
  { id: 'charcoal-grey', name: 'Charcoal Grey', price: 0, color: '#363b40', type: 'Premium Wool' },
  { id: 'black-tux', name: 'Black Tuxedo', price: 40, color: '#111111', type: 'Luxury Blend' },
  { id: 'light-grey', name: 'Light Grey', price: 0, color: '#9fa3a9', type: 'Cotton Blend' },
  { id: 'royal-blue', name: 'Royal Blue', price: 20, color: '#2b4f81', type: 'Super 120s' },
  { id: 'beige-linen', name: 'Beige Linen', price: 15, color: '#d0c3ab', type: 'Pure Linen' },
];

const jacketStyles = [
  { id: 'single-1', name: 'Single-breasted 1 button', base: 'single', btns: 1 },
  { id: 'single-2', name: 'Single-breasted 2 buttons', base: 'single', btns: 2 },
  { id: 'double-4', name: 'Double-breasted 4 buttons', base: 'double', btns: 4 },
  { id: 'double-6', name: 'Double-breasted 6 buttons', base: 'double', btns: 6 },
  { id: 'mandarin', name: 'Mandarin', base: 'mandarin', btns: 5 }
];

const lapelStyles = [
  { id: 'notch', name: 'Notch' },
  { id: 'peak', name: 'Peak' },
  { id: 'shawl', name: 'Shawl' }
];

function App() {
  const [activeTab, setActiveTab] = useState('style');


  const [selections, setSelections] = useState({
    fabric: fabrics[0],
    jacket: jacketStyles[1],
    lapel: lapelStyles[0],
  });

  const basePrice = 219;
  const totalPrice = basePrice + (selections.fabric.price || 0);

  const handleSelect = (category, item) => {
    setSelections(prev => ({ ...prev, [category]: item }));
  };

  const nextStep = () => {
    const currentIndex = tabs.findIndex(t => t.id === activeTab);
    if (currentIndex < tabs.length - 1) {
      setActiveTab(tabs[currentIndex + 1].id);
    } else {
      alert("Added to cart! Proceeding to checkout...");
    }
  };

  
  const SuitPreview = () => {
    const color = selections.fabric.color;
    const isDouble = selections.jacket.base === 'double';
    const isPeak = selections.lapel.id === 'peak';
    const isMandarin = selections.jacket.base === 'mandarin';
    const isShawl = selections.lapel.id === 'shawl';

    return (
      <div className="suit-preview-wrapper" style={{ overflow: 'visible' }}>
        <svg viewBox="0 0 500 700" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" style={{ overflow: 'visible' }}>
          <defs>
            <filter id="soft-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="20" stdDeviation="25" floodOpacity="0.15" />
            </filter>

           
            <linearGradient id="jacket-lighting" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.08)" />
              <stop offset="30%" stopColor="rgba(255,255,255,0.02)" />
              <stop offset="70%" stopColor="rgba(0,0,0,0.15)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.4)" />
            </linearGradient>

            <linearGradient id="sleeve-left-light" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.15)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.2)" />
            </linearGradient>

            <linearGradient id="sleeve-right-light" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.3)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.06)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.15)" />
            </linearGradient>

            
            <linearGradient id="lapel-shadow" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(0,0,0,0.5)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0)" />
            </linearGradient>

            <linearGradient id="trouser-lighting" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.05)" />
              <stop offset="50%" stopColor="rgba(0,0,0,0.1)" />
              <stop offset="100%" stopColor="rgba(0,0,0,0.35)" />
            </linearGradient>
          </defs>

          <g filter="url(#soft-shadow)">

          
            <g id="trousers" transform="translate(0, -20)">
              
              <path d="M120,530 C120,530 200,530 380,530 L395,640 C395,640 250,700 240,710 L110,650 Z" fill={color} stroke="rgba(0,0,0,0.3)" strokeWidth="0.5" style={{ filter: 'brightness(0.8)' }} />
           
              <path d="M100,550 C100,550 180,550 400,550 L415,670 C415,670 270,730 260,740 L90,670 Z" fill={color} stroke="rgba(0,0,0,0.4)" strokeWidth="0.5" />
              <path d="M100,550 C100,550 180,550 400,550 L415,670 C415,670 270,730 260,740 L90,670 Z" fill="url(#trouser-lighting)" style={{ mixBlendMode: 'overlay' }} />

             
              <path d="M255,550 L270,735" stroke="rgba(255,255,255,0.1)" strokeWidth="2" fill="none" />
              <path d="M253,550 L268,735" stroke="rgba(0,0,0,0.15)" strokeWidth="2" fill="none" />
             
              <rect x="100" y="550" width="300" height="25" fill={color} stroke="rgba(0,0,0,0.2)" strokeWidth="1" transform="skewX(-5)" style={{ filter: 'brightness(0.95)' }} />
            </g>

            
            <g id="jacket-base">
             
              <path d="M225,50 C235,55 245,60 250,65 C255,60 265,55 275,50 C280,60 280,75 270,80 C265,75 255,75 250,75 C245,75 235,75 230,80 C220,75 220,60 225,50 Z" fill="#ffffff" />
              <path d="M230,80 L250,110 L270,80 Z" fill="#ffffff" />
              
              <path d="M245,95 L255,95 L260,180 L250,195 L240,180 Z" fill="#0d1117" />
              
              <path d="M210,50 L250,220 L290,50 Z" fill="#111" style={{ opacity: 0.8 }} />
            </g>

           
            <path
              d="M175,65 C150,75 145,90 135,120 C110,210 100,320 105,430 C105,440 125,445 130,430 C135,350 145,200 175,125 Z"
              fill={color} stroke="rgba(0,0,0,0.2)" strokeWidth="0.5"
            />
            <path d="M175,65 C150,75 145,90 135,120 C110,210 100,320 105,430 C105,440 125,445 130,430 C135,350 145,200 175,125 Z" fill="url(#sleeve-left-light)" style={{ mixBlendMode: 'overlay' }} />
           
            <path d="M104,420 L130,420 L130,435 L106,435 Z" fill={color} style={{ filter: 'brightness(0.95)' }} />

           
            <path
              d="M325,65 C350,75 355,90 365,120 C390,210 400,320 395,430 C395,440 375,445 370,430 C365,350 355,200 325,125 Z"
              fill={color} stroke="rgba(0,0,0,0.2)" strokeWidth="0.5"
            />
            <path d="M325,65 C350,75 355,90 365,120 C390,210 400,320 395,430 C395,440 375,445 370,430 C365,350 355,200 325,125 Z" fill="url(#sleeve-right-light)" style={{ mixBlendMode: 'overlay' }} />
            
            <path d="M396,420 L370,420 L370,435 L394,435 Z" fill={color} style={{ filter: 'brightness(0.9)' }} />

        
            <path
              id="jacket-body"
              d={isDouble
                ? "M175,65 C200,50 300,50 325,65 C345,110 335,150 330,220 C325,300 335,400 345,460 C320,470 290,480 250,480 C210,480 180,470 155,460 C165,400 175,300 170,220 C165,150 155,110 175,65 Z"
                : "M175,65 C200,50 300,50 325,65 C345,110 335,150 330,220 C325,300 335,400 345,460 C320,470 290,480 250,480 C250,480 245,460 245,460 L245,350 L255,350 L255,460 C255,460 250,480 250,480 C210,480 180,470 155,460 C165,400 175,300 170,220 C165,150 155,110 175,65 Z"
              }
              fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth="1"
            />
         
            <path
              d={isDouble
                ? "M175,65 C200,50 300,50 325,65 C345,110 335,150 330,220 C325,300 335,400 345,460 C320,470 290,480 250,480 C210,480 180,470 155,460 C165,400 175,300 170,220 C165,150 155,110 175,65 Z"
                : "M175,65 C200,50 300,50 325,65 C345,110 335,150 330,220 C325,300 335,400 345,460 C320,470 290,480 250,480 C250,480 245,460 245,460 L245,350 L255,350 L255,460 C255,460 250,480 250,480 C210,480 180,470 155,460 C165,400 175,300 170,220 C165,150 155,110 175,65 Z"
              }
              fill="url(#jacket-lighting)" style={{ mixBlendMode: 'overlay' }}
            />

            
            <path d="M190,250 C190,300 195,380 185,450" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1.5" />
            <path d="M310,250 C310,300 305,380 315,450" fill="none" stroke="rgba(0,0,0,0.1)" strokeWidth="1.5" />

           
            {!isMandarin && (
              <g id="lapel-layer">
                
                <path
                  d={isPeak
                    ? "M205,50 C195,60 170,140 160,165 L210,185 L180,180 C180,180 240,280 250,320 L240,280 C240,280 215,80 205,50 Z"
                    : isShawl
                      ? "M205,50 C185,70 170,160 190,220 C210,270 240,300 250,320 C240,280 215,80 205,50 Z"
                      : "M205,50 C195,60 180,130 170,160 L195,170 L185,175 C185,175 240,280 250,320 L240,280 C240,280 215,80 205,50 Z"
                  }
                  fill={color} stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" style={{ filter: 'brightness(1.05)' }}
                />
                <path
                  d={isPeak
                    ? "M205,50 C195,60 170,140 160,165 L210,185 L180,180 C180,180 240,280 250,320 L240,280 C240,280 215,80 205,50 Z"
                    : isShawl
                      ? "M205,50 C185,70 170,160 190,220 C210,270 240,300 250,320 C240,280 215,80 205,50 Z"
                      : "M205,50 C195,60 180,130 170,160 L195,170 L185,175 C185,175 240,280 250,320 L240,280 C240,280 215,80 205,50 Z"
                  }
                  fill="url(#jacket-lighting)" style={{ mixBlendMode: 'overlay' }}
                />

               
                <path
                  d={isPeak
                    ? "M295,50 C305,60 330,140 340,165 L290,185 L320,180 C320,180 260,280 250,320 L260,280 C260,280 285,80 295,50 Z"
                    : isShawl
                      ? "M295,50 C315,70 330,160 310,220 C290,270 260,300 250,320 C260,280 285,80 295,50 Z"
                      : "M295,50 C305,60 320,130 330,160 L305,170 L315,175 C315,175 260,280 250,320 L260,280 C260,280 285,80 295,50 Z"
                  }
                  fill={color} stroke="rgba(0,0,0,0.2)" strokeWidth="0.5" style={{ filter: 'brightness(0.95)' }}
                />
                <path
                  d={isPeak
                    ? "M295,50 C305,60 330,140 340,165 L290,185 L320,180 C320,180 260,280 250,320 L260,280 C260,280 285,80 295,50 Z"
                    : isShawl
                      ? "M295,50 C315,70 330,160 310,220 C290,270 260,300 250,320 C260,280 285,80 295,50 Z"
                      : "M295,50 C305,60 320,130 330,160 L305,170 L315,175 C315,175 260,280 250,320 L260,280 C260,280 285,80 295,50 Z"
                  }
                  fill="url(#jacket-lighting)" style={{ mixBlendMode: 'overlay' }}
                />
              </g>
            )}

            {isMandarin && (
              <path d="M210,50 C230,45 270,45 290,50 L280,60 C260,55 240,55 220,60 Z" fill={color} style={{ filter: 'brightness(1.1)' }} stroke="rgba(0,0,0,0.2)" />
            )}


            <g id="buttons">
              {selections.jacket.btns === 1 && <circle cx="250" cy="350" r="4.5" fill="#111" />}
              {selections.jacket.btns === 2 && (
                <>
                  <circle cx="250" cy="320" r="4.5" fill="#111" />
                  <circle cx="250" cy="370" r="4.5" fill="#111" />
                </>
              )}
              {selections.jacket.btns === 4 && (
                <>
                  <circle cx="225" cy="330" r="4.5" fill="#111" />
                  <circle cx="275" cy="330" r="4.5" fill="#111" />
                  <circle cx="225" cy="380" r="4.5" fill="#111" />
                  <circle cx="275" cy="380" r="4.5" fill="#111" />
                </>
              )}
              {selections.jacket.btns === 6 && (
                <>
                  <circle cx="215" cy="280" r="4.5" fill="#111" />
                  <circle cx="285" cy="280" r="4.5" fill="#111" />
                  <circle cx="225" cy="330" r="4.5" fill="#111" />
                  <circle cx="275" cy="330" r="4.5" fill="#111" />
                  <circle cx="225" cy="380" r="4.5" fill="#111" />
                  <circle cx="275" cy="380" r="4.5" fill="#111" />
                </>
              )}
              {selections.jacket.btns === 5 && (
                <>
                  <circle cx="250" cy="120" r="4.5" fill="#111" />
                  <circle cx="250" cy="180" r="4.5" fill="#111" />
                  <circle cx="250" cy="240" r="4.5" fill="#111" />
                  <circle cx="250" cy="300" r="4.5" fill="#111" />
                  <circle cx="250" cy="360" r="4.5" fill="#111" />
                </>
              )}
            </g>

           
            <g id="pockets">
              
              <path d="M165,370 C165,370 180,380 205,370 L205,385 C180,395 165,385 165,385 Z" fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" style={{ filter: 'brightness(1.02)' }} />
              
              <path d="M335,370 C335,370 320,380 295,370 L295,385 C320,395 335,385 335,385 Z" fill={color} stroke="rgba(0,0,0,0.15)" strokeWidth="0.5" style={{ filter: 'brightness(0.92)' }} />
             
              <path d="M305,200 L330,195 L330,200 L305,205 Z" fill="rgba(0,0,0,0.3)" />
              <path d="M305,200 L330,195 L330,202 L305,207 Z" fill={color} stroke="rgba(0,0,0,0.1)" strokeWidth="0.5" style={{ filter: 'brightness(1.05)' }} />
            </g>

          </g>
        </svg>
      </div>
    );
  };

  const renderOptions = () => {
    switch (activeTab) {
      case 'fabric':
        return (
          <div className="options-panel-inner animate-fade-in">
            <h3 className="section-title">FABRIC</h3>
            <div className="three-col-grid">
              {fabrics.map(fabric => (
                <div
                  key={fabric.id}
                  className={`swatch-card ${selections.fabric.id === fabric.id ? 'active' : ''}`}
                  onClick={() => handleSelect('fabric', fabric)}
                >
                  <div className="swatch-circle-container">
                    <div className="swatch-circle" style={{ backgroundColor: fabric.color }}></div>
                    {selections.fabric.id === fabric.id && (
                      <div className="swatch-selected-badge">
                        <CheckCircle2 size={16} color="white" fill="black" />
                      </div>
                    )}
                  </div>
                  <div className="swatch-name">{fabric.name}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'style':
        return (
          <div className="options-panel-inner animate-fade-in">
            <h3 className="section-title">STYLE</h3>
            <div className="three-col-grid">
              {jacketStyles.map(style => (
                <div
                  key={style.id}
                  className={`style-card`}
                  onClick={() => handleSelect('jacket', style)}
                >
                  <div className="style-icon-wrapper">
                    <svg viewBox="0 0 100 100" fill="none" stroke="#222" strokeWidth="1.5" className="style-svg">
                      <rect x="25" y="10" width="50" height="80" rx="4" />
                      <path d="M50,30 L50,90" />
                      {style.base !== 'double' ? (
                        <circle cx="50" cy="45" r="2" fill="#222" />
                      ) : (
                        <>
                          <circle cx="40" cy="45" r="2" fill="#222" />
                          <circle cx="60" cy="45" r="2" fill="#222" />
                          <circle cx="40" cy="55" r="2" fill="#222" />
                          <circle cx="60" cy="55" r="2" fill="#222" />
                        </>
                      )}
                    </svg>
                    {selections.jacket.id === style.id && (
                      <div className="style-selected-badge">
                        <CheckCircle2 size={24} color="white" fill="#222" strokeWidth={1} />
                      </div>
                    )}
                  </div>
                  <div className="style-name">{style.name}</div>
                </div>
              ))}
            </div>

            <h3 className="section-title" style={{ marginTop: '40px' }}>Mix & match fabrics</h3>
            <div className="three-col-grid">
              <div className="style-card">
                <div className="style-icon-wrapper" style={{ padding: '10px' }}>
                  <Layers strokeWidth={1} size={40} className="text-[#333]" />
                  <div className="style-selected-badge">
                    <CheckCircle2 size={24} color="white" fill="#222" strokeWidth={1} />
                  </div>
                </div>
                <div className="style-name">Same Fabric</div>
              </div>
              <div className="style-card">
                <div className="style-icon-wrapper" style={{ padding: '10px' }}>
                  <Layers strokeWidth={1} size={40} className="text-[#999]" style={{ opacity: 0.5 }} />
                </div>
                <div className="style-name">Different Fabrics</div>
              </div>
            </div>

            <h3 className="section-title" style={{ marginTop: '40px' }}>Lapel style</h3>
            <div className="three-col-grid">
              {lapelStyles.map(lapel => (
                <div
                  key={lapel.id}
                  className={`style-card`}
                  onClick={() => handleSelect('lapel', lapel)}
                >
                  <div className="style-icon-wrapper lapel-mock">
                    <span className="lapel-mock-text">{lapel.name[0]}</span>
                    {selections.lapel.id === lapel.id && (
                      <div className="style-selected-badge">
                        <CheckCircle2 size={24} color="white" fill="#222" strokeWidth={1} />
                      </div>
                    )}
                  </div>
                  <div className="style-name">{lapel.name}</div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'accent':
        return (
          <div className="options-panel-inner animate-fade-in">
            <h3 className="section-title">ACCENTS</h3>
            <p className="fallback-text" style={{ fontSize: '13px', color: '#666' }}>Additional configuration options like internal lining, initials, and thread color go here.</p>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="app-container">
      
      <aside className="options-sidebar">
        {renderOptions()}
      </aside>

      
      <main className="main-workspace">

       
        <header className="top-nav">
          <div className="nav-left">
            <Menu strokeWidth={1.5} size={28} className="cursor-pointer" />
            <span className="logo-text">Effe Bespoke</span>
          </div>
          <div className="nav-right">
            <MessageSquare strokeWidth={1.5} size={22} className="icon-btn" />
            <Share strokeWidth={1.5} size={22} className="icon-btn" />
            <Heart strokeWidth={1.5} size={22} className="icon-btn" />
            <ShoppingBag strokeWidth={1.5} size={22} className="icon-btn" />
          </div>
        </header>

        
        <div className="workspace-content">

         
          <nav className="vertical-tabs">
            {tabs.map(tab => {
              const Icon = tab.icon;
              return (
                <div
                  key={tab.id}
                  className={`v-tab ${activeTab === tab.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <div className="v-tab-icon-wrapper"><Icon strokeWidth={1} size={28} /></div>
                  <span className="v-tab-label">{tab.label}</span>
                </div>
              )
            })}
          </nav>

       
          <div className="suit-display-area">
            <SuitPreview />

          
            <div className="display-controls">
              <button className="round-btn"><ChevronLeft strokeWidth={1.5} size={24} color="#666" /></button>
              <button className="round-btn"><ChevronRight strokeWidth={1.5} size={24} color="#666" /></button>
            </div>
          </div>

          
          <div className="right-info-panel">
            <h1 className="suit-title">Your<br />Custom Suit</h1>

            <div className="price-container">
              <span className="price-amount">{totalPrice}€</span>
              <span className="price-tax">VAT incl.</span>
            </div>

            <button className="next-btn" onClick={nextStep}>next</button>

            <div className="shipping-info">
              <p>Order today<br />receive in 4 weeks. <span className="info-icon">i</span></p>
              <p className="free-shipping">Free shipping</p>
            </div>
          </div>
        </div>

       
        <div className="bottom-tools">
          <div className="tool-btn">
            <div className="tool-icon-wrapper"><User strokeWidth={1.5} size={24} color="#666" /></div>
            <span>SKIN TONE</span>
          </div>
          <div className="tool-btn">
            <div className="tool-icon-wrapper"><ZoomIn strokeWidth={1.5} size={24} color="#666" /></div>
            <span>ZOOM</span>
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
