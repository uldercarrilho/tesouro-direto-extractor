# 🎯 Tesouro Direto Extractor

Uma extensão do Chrome que extrai dados de títulos públicos brasileiros (Tesouro Direto) do Status Invest e os integra com o Google Sheets através do Google Apps Script.

## 📋 Visão Geral

Este projeto implementa uma **solução híbrida de Extensão Chrome + Google Apps Script** para extrair dados de títulos do Tesouro Direto do [Status Invest](https://statusinvest.com.br) e disponibilizá-los no Google Sheets. A solução fornece uma forma confiável de acessar dados de títulos públicos brasileiros sem encontrar limitações de web scraping.

## 🚀 Funcionalidades

- **Extração de dados com um clique** das páginas de Tesouro Direto do Status Invest
- **Dados de títulos em tempo real** incluindo títulos e preços de venda
- **Integração com Google Sheets** com funções personalizadas
- **Extração de dados confiável** - executa no seu navegador
- **Interface moderna** com navegação rápida para páginas de origem
- **Cache automático de dados** e validação
- **Detecção automática de páginas** de tesouro do Status Invest
- **Tratamento de erros robusto** com feedback do usuário

## 🏗️ Arquitetura

A solução usa uma abordagem híbrida:

```
┌─────────────────┐    ┌───────────────────────┐    ┌─────────────────┐
│   Status Invest │    │   Extensão Chrome     │    │  Google Apps    │
│   Página Tesouro│◄──►│   (Script de Conteúdo)│◄──►│  Script Web App │
│                 │    │                       │    │                 │
└─────────────────┘    └───────────────────────┘    └─────────────────┘
                                │                           │
                                ▼                           ▼
                       ┌─────────────────┐          ┌─────────────────┐
                       │   Interface     │          │   Google Sheets │
                       │   Popup da      │          │   Funções       │
                       │   Extensão      │          │                 │
                       └─────────────────┘          └─────────────────┘
```

**Fluxo de Dados:**
1. **Usuário visita** a página de Tesouro Direto do Status Invest
2. **Extensão detecta** a página e habilita a extração
3. **Usuário clica** no botão "Extrair Dados"
4. **Script de conteúdo** analisa o layout baseado em cards do Status Invest
5. **Dados são formatados** e enviados para o Google Apps Script
6. **Apps Script valida** e armazena em cache os dados
7. **Funções do Google Sheets** acessam os dados em cache

## 📁 Estrutura do Projeto

```
tesouro-direto-extractor/
├── tesouro-direto-extension/     # Arquivos da extensão Chrome
│   ├── manifest.json             # Configuração da extensão (Manifest V3)
│   ├── popup.html                # Interface do usuário
│   ├── popup.js                  # Lógica do popup
│   ├── content.js                # Extração de dados do Status Invest
│   ├── background.js             # Service worker
│   ├── welcome.html              # Página de configuração
│   └── README.md                 # Documentação da extensão
├── tesouro-direto-apps-script.gs # Código do Google Apps Script
└── README.md                     # Este arquivo
```

## 🚀 Início Rápido

### Pré-requisitos

- Navegador Google Chrome (ou baseado em Chromium)
- Conta Google (para Google Apps Script)
- Acesso às páginas de Tesouro Direto do Status Invest

### Passo 1: Configurar Google Apps Script

#### 1.1 Criar Script a partir do Google Sheets

1. Crie uma nova planilha ou abra uma existente
2. No menu superior, clique em **"Extensões"** → **"Apps Script"**
3. Delete o código padrão `myFunction`
4. Copie todo o conteúdo do arquivo `tesouro-direto-apps-script.gs`
5. Cole no editor do Google Apps Script e salve (Ctrl+S)

#### 1.2 Implantar como Aplicativo Web

1. Clique em **"Implantar"** → **"Nova implantação"**
2. Escolha **"Aplicativo web"** como tipo
3. Configure:
   - **Executar como**: Eu (sua conta)
   - **Quem tem acesso**: Qualquer pessoa
4. Clique em **"Implantar"** e autorize quando solicitado
5. **Copie a URL do aplicativo web** (você precisará para a extensão)

### Passo 2: Instalar Extensão Chrome

#### 2.1 Carregar a Extensão

1. Abra `chrome://extensions/`
2. Ative o **"Modo desenvolvedor"**
3. Clique em **"Carregar sem compactação"**
4. Selecione a pasta `tesouro-direto-extension`

#### 2.2 Configurar a Extensão

1. Clique no ícone da extensão na barra de ferramentas
2. Cole a URL do seu aplicativo web do Google Apps Script
3. Clique em **"Salvar"**

### Passo 3: Testar a Extensão

1. Navegue até [statusinvest.com.br/#tesouro-section](https://statusinvest.com.br/#tesouro-section)
2. Aguarde a página carregar completamente
3. Clique no ícone da extensão
4. Clique em **"Extrair Dados do Tesouro Direto"**
5. Aguarde a confirmação de sucesso

### Passo 4: Usar Dados no Google Sheets

#### Testar as Funções

| Função | Descrição | Exemplo |
|--------|-----------|---------|
| `=TESOURO_STATUS()` | Status do cache | `=TESOURO_STATUS()` |
| `=TESOURO_TITULOS()` | Lista de títulos | `=TESOURO_TITULOS()` |
| `=TESOURO_PRECO(titulo)` | Preço do título | `=TESOURO_PRECO("Tesouro Prefixado 2026")` |
| `=TESOURO_REFRESH()` | Força atualização | `=TESOURO_REFRESH()` |

#### Criar Tabela de Dados

1. Na célula C1, digite "Título"
2. Na célula D1, digite "Preço"
3. Na célula C2, digite: `=TESOURO_TITULOS()`
4. Na célula D2, digite: `=TESOURO_PRECO(C2)`
5. Copie a fórmula para baixo para mais títulos

## 🔧 Funcionalidades Implementadas

### Extensão Chrome

- ✅ **Extração de dados** com um clique das páginas de Tesouro Direto
- ✅ **Detecção automática** de páginas do Status Invest
- ✅ **Interface popup** limpa e moderna
- ✅ **Configuração** para URL do Google Apps Script
- ✅ **Tratamento de erros** e feedback do usuário
- ✅ **Navegação direta** para página de Tesouro Direto

### Google Apps Script

- ✅ **Endpoint HTTP POST** para receber dados da extensão
- ✅ **Endpoint HTTP GET** para informações do serviço
- ✅ **Validação e sanitização** de dados
- ✅ **Sistema de cache persistente** (1 hora por padrão)
- ✅ **Funções para Google Sheets**:
  - `TESOURO_PRECO(titulo)` - Retorna preço como número
  - `TESOURO_TITULOS()` - Lista todos os títulos
  - `TESOURO_STATUS()` - Informações do cache
  - `TESOURO_REFRESH()` - Força atualização
- ✅ **Logs detalhados** para debugging

## 🔍 Detalhes Técnicos

### Permissões Necessárias

- `activeTab` - Acesso à aba atual para extração de dados
- `storage` - Salvar configurações
- `https://statusinvest.com.br/*` - Acesso às páginas do Status Invest
- `https://script.google.com/*` - Acesso ao Google Apps Script

### Compatibilidade do Navegador

- Chrome 88+ (Manifest V3)
- Edge 88+ (baseado em Chromium)
- Outros navegadores baseados em Chromium

### Integração com Status Invest

- **URL**: `https://statusinvest.com.br/#tesouro-section`
- **Layout**: Design moderno baseado em cards
- **Seletor de Título**: `h4[title="Nome do título"]`
- **Seletor de Preço**: `span[title="Valor de venda do título"]`
- **Container**: `.list.tesouro`

### Formato dos Dados

```json
{
  "bonds": [
    {
      "titulo": "Tesouro Prefixado com Juros Semestrais 2035",
      "preco": "823,57"
    }
  ],
  "extractionTime": "2024-01-15T10:30:00Z",
  "sourceUrl": "https://statusinvest.com.br/#tesouro-section",
  "totalBonds": 1,
  "source": "Status Invest"
}
```

## 🎯 Casos de Uso

- **Análise de Investimentos** - Acesso em tempo real aos preços de títulos públicos
- **Gestão de Portfólio** - Acompanhar performance dos títulos no Google Sheets
- **Relatórios Automatizados** - Integrar dados dos títulos em relatórios financeiros

## 🔧 Solução de Problemas

### Problemas Comuns

| Problema | Solução |
|----------|---------|
| Extensão não funciona | Recarregue em `chrome://extensions/` |
| Nenhum dado encontrado | Aguarde página carregar completamente |
| Falha ao enviar dados | Verifique URL do Apps Script |
| Funções não funcionam | Use `=TESOURO_STATUS()` para verificar |

### Modo Debug

1. **Extensão**: Clique direito no ícone → "Inspecionar popup"
2. **Script de Conteúdo**: F12 → Console na página do Status Invest
3. **Apps Script**: Editor → Visualizar → Log de execução

## 📈 Melhorias Futuras

- **Extração automática** no carregamento da página
- **Exportação de dados** para CSV/Excel
- **Rastreamento de dados históricos**
- **Suporte a múltiplas páginas**
- **Opções de filtragem avançada**
- **Gráficos de visualização de dados**

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para:

- 🐛 Enviar problemas e solicitações de funcionalidades
- 🔧 Criar pull requests para melhorias
- 📚 Melhorar a documentação
- 🌐 Adicionar suporte para fontes de dados adicionais

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

A Licença MIT permite uso comercial, modificação, distribuição e uso privado, com o único requisito de incluir a licença e aviso de direitos autorais.

---

**⭐ Se este projeto foi útil para você, considere dar uma estrela no repositório!**
