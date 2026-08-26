import { supabase } from './supabaseClient';
import React, { useState } from 'react';
import './App.css';

function App() {
  // Função para simular o envio dos dados dos sensores dos DOIS tanques ao mesmo tempo para a nuvem
  async function enviarDadosSensores() {
    const dadosTanque1 = {
      condutividade: 450,       
      temperatura_agua: 24.5,   
      co2: 410,                 
      turbidez: 12,             
      ph: 6.8,                  
      luminosidade: 850,        
      categoria: 'Tanque 1 - Aguape'
    };

    const dadosTanque2 = {
      condutividade: 480,       
      temperatura_agua: 25.1,   
      co2: 490,                 
      turbidez: 22,             
      ph: 7.4,                  
      luminosidade: 850,        
      categoria: 'Tanque 2 - Controle'
    };

    const { data, error } = await supabase.from('leituras_iot').insert([dadosTanque1, dadosTanque2]);

    if (error) {
      console.error('Erro ao enviar:', error.message);
      alert('Erro ao enviar dados dos tanques para a nuvem!');
    } else {
      console.log('Sucesso:', data);
      alert('Dados do Tanque 1 (Aguapé) e Tanque 2 (Controle) enviados com sucesso!');
    }
  }
  
  const [theme, setTheme] = useState('light');
  const [anotacoes, setAnotacoes] = useState({});

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    document.documentElement.setAttribute('data-theme', nextTheme);
  };

  const handleAnotacaoChange = (sensorNome, valor) => {
    setAnotacoes(prev => ({
      ...prev,
      [sensorNome]: valor
    }));
  };

  // Configuração dos sensores estruturada com classes CSS no lugar de emojis comuns
  const sensoresTanque1 = [
    { nome: "Condutividade (T1)", classeIcone: "icon-lightning", valorSimulado: "450 µS/cm", status: "Estável" },
    { nome: "Turbidez da Água (T1)", classeIcone: "icon-drop", valorSimulado: "3.2 NTU", status: "Ideal" },
    { nome: "pH da Água (T1)", classeIcone: "icon-ph", valorSimulado: "6.8 pH", status: "Estável" },
    { nome: "Dióxido de Carbono - CO₂ (T1)", classeIcone: "icon-co2-leaf", valorSimulado: "415 ppm", status: "Otimizado" },
    { nome: "Luminosidade (T1)", classeIcone: "icon-sun", valorSimulado: "1200 lux", status: "Normal" },
    { nome: "Temperatura (T1)", classeIcone: "icon-thermometer", valorSimulado: "24.5 °C", status: "Estável" },
    { nome: "Câmera ESP32-CAM (T1)", classeIcone: "icon-camera-tech", valorSimulado: "ONLINE", status: "Monitorando" }
  ];

  const sensoresTanque2 = [
    { nome: "Condutividade (T2)", classeIcone: "icon-lightning", valorSimulado: "480 µS/cm", status: "Alerta Leve" },
    { nome: "Turbidez da Água (T2)", classeIcone: "icon-drop", valorSimulado: "5.8 NTU", status: "Regular" },
    { nome: "pH da Água (T2)", classeIcone: "icon-ph", valorSimulado: "7.4 pH", status: "Estável" },
    { nome: "Dióxido de Carbono - CO₂ (T2)", classeIcone: "icon-co2-leaf", valorSimulado: "490 ppm", status: "Normal" },
    { nome: "Luminosidade (T2)", classeIcone: "icon-sun", valorSimulado: "1200 lux", status: "Normal" },
    { nome: "Temperatura (T2)", classeIcone: "icon-thermometer", valorSimulado: "25.1 °C", status: "Estável" },
    { nome: "Câmera ESP32-CAM (T2)", classeIcone: "icon-camera-tech", valorSimulado: "ONLINE", status: "Monitorando" }
  ];

  return (
    <div className="app-container">
      {/* Navbar */}
      <header className="navbar">
        <div className="logo">
          Science <span className="cursive-text">Girls</span>
        </div>
        <nav className="nav-links">
          <a href="#projeto">O Projeto</a>
          <a href="#tecnologia">Tecnologia</a>
          <a href="#equipe">Quem Somos</a>
        </nav>
        <button className="theme-toggle" onClick={toggleTheme}>
          {theme === 'light' ? '🌙 Modo Escuro' : '☀️ Modo Claro'}
        </button>
      </header>

      {/* Hero Section */}
      <section className="hero-section animate-fade-in">
        <div className="hero-content">
          <span className="hero-tag">Mulheres na Ciência & Sustentabilidade</span>
          <h1>Inovação Tecnológica com o Poder do <span className="cursive-text">Aguapé</span></h1>
          <p>
            Unindo a sensibilidade da ciência feminina ao monitoramento de precisão para desvendar o potencial ecológico e sustentável da macrofita água-pé.
          </p>
          <a href="#projeto" className="btn-primary">Conhecer Pesquisa</a>
        </div>
        <div className="hero-visual">
          <div className="water-plant-container animate-float">
            <div className="plant-leaf leaf-left"></div>
            <div className="plant-leaf leaf-right"></div>
            <div className="plant-leaf leaf-center"></div>
            <div className="water-line"></div>
          </div>
        </div>
      </section>

      {/* Seção O Projeto */}
      <section id="projeto" className="section-padding">
        <div className="container grid-flex">
          <div className="text-block">
            <h2 className="section-title">O Uso Sustentável do <span className="cursive-text">Aguapé</span></h2>
            <p>
              O aguapé é uma planta aquática com uma capacidade impressionante de fitorremediação — ou seja, ela atua como um filtro natural, absorvendo poluentes e metais pesados da água.
            </p>
            <p style={{ marginTop: '1.5rem' }}>
              Nosso projeto estuda como manejar essa biomassa de forma inteligente e sustentável, transformando o que muitas vezes é visto como uma praga ambiental em uma solução tecnológica viva para a despoluição e monitoramento de ecossistemas hídricos.
            </p>
          </div>
          <div className="card-highlight">
            <div className="card-box">
              <h3>Por que o Aguapé?</h3>
              <ul>
                <li>Filtração biológica de alta eficiência.</li>
                <li>Biomassa rica para geração de subprodutos verdes.</li>
                <li>Indicador biológico natural de qualidade da água.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>
      {/* Seção Tecnologia e Sensores Duplicados e Animados */}
      <section id="tecnologia" className="section-padding bg-alt">
        <div className="container">
          <div className="center-title">
            <h2 className="section-title">Painel de <span className="cursive-text">Sensores</span></h2>
            <p className="subtitle">Métricas em tempo real integradas à IoT com animação fluida de monitoramento estrutural.</p>
          </div>
          
          {/* VISUALIZAÇÃO DO TANQUE 1 */}
          <h3 className="group-title" style={{ marginTop: '2rem', marginBottom: '2rem', textAlign: 'center', color: '#00adb5' }}>Tanque 1 — Tratamento com Aguapé</h3>
          <div className="sensor-flex-grid">
            {sensoresTanque1.map((sensor, idx) => (
              <div className="sensor-card" key={idx}>
                <div className="sensor-header">
                  <div className="sensor-icon-animated">
                    <div className={sensor.classeIcone}></div>
                  </div>
                  <span className="sensor-status">{sensor.status}</span>
                </div>
                <h4>{sensor.nome}</h4>
                <div className="sensor-value-display">
                  <span className="current-value">{sensor.valorSimulado}</span>
                  <span className="value-label">Leitura Atual</span>
                </div>
                <div className="sensor-notes-area">
                  <label>Anotações de Alteração:</label>
                  <textarea 
                    placeholder="Ex: Identificado pico de acidez às 14h..."
                    value={anotacoes[sensor.nome] || ''}
                    onChange={(e) => handleAnotacaoChange(sensor.nome, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* VISUALIZAÇÃO DO TANQUE 2 */}
          <h3 className="group-title" style={{ marginTop: '4rem', marginBottom: '2rem', textAlign: 'center', color: '#ba2640' }}>Tanque 2 — Controle </h3>
          <div className="sensor-flex-grid">
            {sensoresTanque2.map((sensor, idx) => (
              <div className="sensor-card" key={idx}>
                <div className="sensor-header">
                  <div className="sensor-icon-animated">
                    <div className={sensor.classeIcone}></div>
                  </div>
                  <span className="sensor-status">{sensor.status}</span>
                </div>
                <h4>{sensor.nome}</h4>
                <div className="sensor-value-display">
                  <span className="current-value">{sensor.valorSimulado}</span>
                  <span className="value-label">Leitura Atual</span>
                </div>
                <div className="sensor-notes-area">
                  <label>Anotações de Alteração:</label>
                  <textarea 
                    placeholder="Ex: Nível de turbidez acima do esperado..."
                    value={anotacoes[sensor.nome] || ''}
                    onChange={(e) => handleAnotacaoChange(sensor.nome, e.target.value)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Seção Equipe */}
      <section id="equipe" className="section-padding">
        <div className="container">
          <div className="center-title">
            <h2 className="section-title">Quem Faz a <span className="cursive-text">Ciência</span> Acontecer</h2>
            <p className="subtitle">Conheça o time de pesquisadoras e orientadores por trás do Science Girls.</p>
          </div>

          <h3 className="group-title">Orientação Científica</h3>
          <div className="team-flex-grid">
            <div className="member-card">
              <div className="member-avatar">👨‍🏫</div>
              <h4>Prof. Gustavo Carvalho</h4>
              <p className="role">Orientador & Coordenação Técnica</p>
            </div>
            <div className="member-card">
              <div className="member-avatar">👩‍🏫</div>
              <h4>Profa. Ana Lucia</h4>
              <p className="role">Orientadora & Pesquisa Científica</p>
            </div>
          </div>

          {/* CIENTISTAS COM SARAH BEATRIZ INTEGRADA COMO LÍDER SEM EMOJIS */}
          <h3 className="group-title" style={{ marginTop: '4rem' }}>Cientistas do Projeto</h3>
          <div className="team-flex-grid">
            <div className="member-card accent-border">
              <div className="member-avatar">👩‍💻</div>
              <h4>Sarah Beatriz</h4>
              <p className="role">Líder do Projeto & Pesquisadora</p>
            </div>
            <div className="member-card accent-border">
              <div className="member-avatar">👩‍💻</div>
              <h4>Ana Caroline</h4>
              <p className="role">Pesquisadora Science Girls</p>
            </div>
            <div className="member-card accent-border">
              <div className="member-avatar">👩‍💻</div>
              <h4>Sarah Escaravajal</h4>
              <p className="role">Pesquisadora Science Girls</p>
            </div>
            <div className="member-card accent-border">
              <div className="member-avatar">👩‍💻</div>
              <h4>Isadora Copelli</h4>
              <p className="role">Pesquisadora Science Girls</p>
            </div>
          </div>
        </div>
      </section>

      {/* ÁREA DE TESTE COM SIMULAÇÃO INTEGRADA DE AMBOS OS TANQUES */}
      <section style={{ padding: '40px 20px', textAlign: 'center', backgroundColor: 'var(--bg-alt)' }}>
        <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', borderRadius: '12px', background: 'white', boxShadow: '0 4px 15px rgba(0,0,0,0.05)' }}>
          <h3 style={{ marginBottom: '10px', color: '#333' }}>Área de Teste IoT — Configuração Dupla de Tanques</h3>
          <p style={{ fontSize: '14px', color: '#666', marginBottom: '20px' }}>Clique no botão abaixo para simular o envio síncrono das métricas do Tanque 1 e Tanque 2 para o banco Supabase na nuvem.</p>
          <button 
            onClick={enviarDadosSensores} 
            style={{ padding: '12px 24px', fontSize: '16px', fontWeight: 'bold', backgroundColor: '#00adb5', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', boxShadow: '0 4px 6px rgba(0,173,181,0.2)' }}
          >
            🧬 Enviar Métricas (Tanque 1 + Tanque 2)
          </button>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="main-footer">
        <p>&copy; {new Date().getFullYear()} Science Girls • Mulheres na Ciência. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}

export default App;
